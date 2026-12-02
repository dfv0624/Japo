import { Component, computed, inject, signal } from '@angular/core';
import { WORKBOOK_SECTIONS } from '../../data/workbook-data';
import {
  WorkbookBlank,
  WorkbookExerciseItem,
  WorkbookSection,
  WorkbookSectionId
} from '../../models/japanese.models';
import { SpeechService } from '../../services/speech.service';
import { StudyProgressService } from '../../services/study-progress.service';

interface ItemEvaluation {
  submitted: boolean;
  isCorrect: boolean;
}

@Component({
  selector: 'app-workbook-practice',
  templateUrl: './workbook-practice.component.html',
  styleUrl: './workbook-practice.component.css'
})
export class WorkbookPracticeComponent {
  protected readonly studyProgress = inject(StudyProgressService);
  protected readonly speechService = inject(SpeechService);

  readonly activeSectionId = signal<WorkbookSectionId>('renshuu-b5');
  readonly selectedAnswers = signal<Record<string, Record<string, string>>>({});
  readonly evaluations = signal<Record<string, ItemEvaluation>>({});

  readonly availableSections = computed<WorkbookSection[]>(() => {
    const lesson = this.studyProgress.selectedLesson();
    return WORKBOOK_SECTIONS.filter(sec => lesson === 0 || sec.lesson === lesson);
  });

  readonly currentSection = computed<WorkbookSection | null>(() => {
    const sections = this.availableSections();
    if (sections.length === 0) return null;
    const found = sections.find(s => s.id === this.activeSectionId());
    return found || sections[0];
  });

  readonly sectionStats = computed(() => {
    const sec = this.currentSection();
    if (!sec) return { solved: 0, total: 0 };
    const evals = this.evaluations();
    const solved = sec.items.filter(item => evals[item.id]?.isCorrect).length;
    return { solved, total: sec.items.length };
  });

  selectSection(sectionId: WorkbookSectionId): void {
    this.activeSectionId.set(sectionId);
  }

  switchToLessonThree(): void {
    this.studyProgress.setLesson(3);
  }

  isSectionCompleted(section: WorkbookSection): boolean {
    const evals = this.evaluations();
    return section.items.length > 0 && section.items.every(item => evals[item.id]?.isCorrect);
  }

  getSelectedOption(itemId: string, blankId: string): string | null {
    return this.selectedAnswers()[itemId]?.[blankId] ?? null;
  }

  selectOption(itemId: string, blankId: string, option: string): void {
    const currentEval = this.evaluations()[itemId];
    if (currentEval?.submitted && currentEval.isCorrect) return;

    this.selectedAnswers.update(all => ({
      ...all,
      [itemId]: {
        ...(all[itemId] ?? {}),
        [blankId]: option
      }
    }));

    if (currentEval?.submitted) {
      this.evaluations.update(all => {
        const next = { ...all };
        delete next[itemId];
        return next;
      });
    }
  }

  isReadyToCheck(item: WorkbookExerciseItem): boolean {
    const itemMap = this.selectedAnswers()[item.id];
    if (!itemMap) return false;
    return item.blanks.every(blank => Boolean(itemMap[blank.id]));
  }

  getEvaluation(itemId: string): ItemEvaluation | null {
    return this.evaluations()[itemId] ?? null;
  }

  isBlankCorrect(itemId: string, blank: WorkbookBlank): boolean {
    const chosen = this.getSelectedOption(itemId, blank.id);
    if (!chosen) return false;
    return chosen === blank.correctAnswer || Boolean(blank.altAccepted?.includes(chosen));
  }

  checkItem(item: WorkbookExerciseItem): void {
    if (!this.isReadyToCheck(item)) return;
    const isCorrect = item.blanks.every(blank => this.isBlankCorrect(item.id, blank));
    this.evaluations.update(all => ({
      ...all,
      [item.id]: { submitted: true, isCorrect }
    }));
    this.studyProgress.recordAnswer(isCorrect);
    if (isCorrect) {
      this.speechService.speak(item.fullJp);
    }
  }

  retryItem(itemId: string): void {
    this.evaluations.update(all => {
      const next = { ...all };
      delete next[itemId];
      return next;
    });
    this.selectedAnswers.update(all => {
      const next = { ...all };
      delete next[itemId];
      return next;
    });
  }

  resetCurrentSection(): void {
    const sec = this.currentSection();
    if (!sec) return;
    const itemIds = new Set(sec.items.map(i => i.id));
    this.evaluations.update(all => {
      const next = { ...all };
      for (const id of itemIds) delete next[id];
      return next;
    });
    this.selectedAnswers.update(all => {
      const next = { ...all };
      for (const id of itemIds) delete next[id];
      return next;
    });
  }
}
