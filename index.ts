console.clear();
import { fromEvent, Observable, timer } from 'rxjs';
import { tap, scan, map, switchMap, takeWhile, take } from 'rxjs/operators';
import {
  movingDot,
  moveDot,
  setDotSize,
  setElementText,
  setRandomColor,
} from './dom-updater';
import { happyEnd } from './happy-end';

const MIN_TICK_RATE = 125;

// Represents game complexity : the bigger number , the bigger complexity. F.E. : for 100 - counter reduces every second
const TICK_RATE = 1000;
const TICK_REDUCE_STEP = 50;
// Represents reduce size rate complexity, where 1 - INSANE , 10 - EASY
const TICK_COMPLEXITY = 7;
// Represents click size complexity , optimal value - 10
const SIZE_COMPLEXITY = 10;

interface State {
  score: number;
  tick_in_milliseconds: number;
  currentTick: number;
}

const startingState: State = {
  score: 0,
  tick_in_milliseconds: TICK_RATE,
  currentTick: TICK_COMPLEXITY,
};

function createCountdown(
  startNumber: number,
  tickRate: number
): Observable<number> {
  return timer(0, tickRate).pipe(
    map((i) => startNumber - i),
    take(startNumber + 1)
  );
}

const updateState = (acc: State, event: Event): State => {
  return {
    score: acc.score + 1,
    currentTick: TICK_COMPLEXITY,
    tick_in_milliseconds: Math.max(
      MIN_TICK_RATE,
      acc.tick_in_milliseconds - TICK_REDUCE_STEP
    ),
  };
};

const game$ = fromEvent(movingDot, 'mouseover').pipe(
  tap(() => {
    moveDot(startingState.currentTick * SIZE_COMPLEXITY);
  }),
  scan(updateState, startingState),
  switchMap((state: State) => {
    setElementText(movingDot, state.score);
    setRandomColor(movingDot);

    return createCountdown(state.currentTick, state.tick_in_milliseconds);
  }),
  tap((value: number) => {
    setDotSize(value * SIZE_COMPLEXITY);
  }),
  takeWhile((value: number) => value > 0)
);

game$.subscribe(
  () => {},
  () => {},
  () => {
    setDotSize(0);

    setTimeout(() => {
      (movingDot as HTMLElement).style.display = 'none';
      happyEnd();
    }, 1000);
  }
);
