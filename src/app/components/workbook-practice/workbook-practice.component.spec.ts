import { TestBed } from '@angular/core/testing';
import { WorkbookPracticeComponent } from './workbook-practice.component';
import { StudyProgressService } from '../../services/study-progress.service';
import { WORKBOOK_SECTIONS } from '../../data/workbook-data';

describe('WorkbookPracticeComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkbookPracticeComponent]
    }).compileComponents();
  });

  it('should create and list all 8 Lesson 3 workbook sections', async () => {
    const fixture = TestBed.createComponent(WorkbookPracticeComponent);
    const studyProgress = TestBed.inject(StudyProgressService);
    studyProgress.setLesson(3);
    await fixture.whenStable();
    fixture.detectChanges();

    const comp = fixture.componentInstance;
    expect(comp).toBeTruthy();
    expect(comp.availableSections().length).toBe(8);
    expect(WORKBOOK_SECTIONS.every(sec => sec.lesson === 3)).toBe(true);

    const tabs = fixture.nativeElement.querySelectorAll('.section-tab-btn');
    expect(tabs.length).toBe(8);
  });

  it('should render reference tables for 練習B-5 and 練習B-7', async () => {
    const fixture = TestBed.createComponent(WorkbookPracticeComponent);
    const studyProgress = TestBed.inject(StudyProgressService);
    studyProgress.setLesson(3);
    await fixture.whenStable();
    fixture.detectChanges();

    const comp = fixture.componentInstance;
    expect(comp.currentSection()?.id).toBe('renshuu-b5');
    expect(fixture.nativeElement.querySelectorAll('.ref-card').length).toBe(5);

    comp.selectSection('renshuu-b7');
    fixture.detectChanges();
    expect(comp.currentSection()?.id).toBe('renshuu-b7');
    expect(fixture.nativeElement.querySelectorAll('.ref-card').length).toBe(5);
  });

  it('should validate multi-blank items, accept altAccepted answers, and update progress', async () => {
    const fixture = TestBed.createComponent(WorkbookPracticeComponent);
    const studyProgress = TestBed.inject(StudyProgressService);
    studyProgress.setLesson(3);
    const initialCount = studyProgress.completedExercisesCount();
    await fixture.whenStable();
    fixture.detectChanges();

    const comp = fixture.componentInstance;
    comp.selectSection('mondai-3');
    fixture.detectChanges();

    const m3Items = comp.currentSection()!.items;
    const item2 = m3Items.find(i => i.id === 'wb-m3-2')!;
    expect(item2).toBeTruthy();

    // Wrong selection first
    comp.selectOption(item2.id, 'b1', 'ここ');
    comp.selectOption(item2.id, 'b2', 'お手洗い');
    comp.checkItem(item2);
    fixture.detectChanges();

    expect(comp.getEvaluation(item2.id)?.isCorrect).toBe(false);
    expect(studyProgress.completedExercisesCount()).toBe(initialCount + 1);

    // Retry with altAccepted ('お手洗い') and correct distance ('あそこ')
    comp.retryItem(item2.id);
    comp.selectOption(item2.id, 'b1', 'あそこ');
    comp.selectOption(item2.id, 'b2', 'お手洗い');
    comp.checkItem(item2);
    fixture.detectChanges();

    expect(comp.getEvaluation(item2.id)?.isCorrect).toBe(true);
    expect(studyProgress.completedExercisesCount()).toBe(initialCount + 2);
  });

  it('should show Lesson 3 switch prompt when Lesson 1 or 2 is selected', async () => {
    const fixture = TestBed.createComponent(WorkbookPracticeComponent);
    const studyProgress = TestBed.inject(StudyProgressService);
    studyProgress.setLesson(1);
    await fixture.whenStable();
    fixture.detectChanges();

    const emptyCard = fixture.nativeElement.querySelector('.empty-lesson-card');
    expect(emptyCard).toBeTruthy();

    const switchBtn = fixture.nativeElement.querySelector('.empty-lesson-card .btn-primary') as HTMLButtonElement;
    switchBtn.click();
    fixture.detectChanges();

    expect(studyProgress.selectedLesson()).toBe(3);
    expect(fixture.nativeElement.querySelector('.empty-lesson-card')).toBeNull();
    expect(fixture.nativeElement.querySelector('.section-tabs')).toBeTruthy();
  });
});
