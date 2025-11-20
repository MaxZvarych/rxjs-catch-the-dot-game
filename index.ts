console.clear();
import { fromEvent, interval, Observable } from 'rxjs';
import { tap, scan, map, switchMap, takeWhile, take } from 'rxjs/operators';
import {
  movingDot,
  moveDot,
  setDotSize,
  setElementText,
  setRandomColor,
} from './dom-updater';
import { happyEnd } from './happy-end';

const MIN_TICK_RATE = 75;

// Represents game complexity : the bigger number , the bigger complexity. F.E. : for 100 - counter reduces every second
const TICK_RATE = 1000;
const TICK_REDUCE_STEP = 25;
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
  return interval(tickRate).pipe(
    map((i) => {
      const size = startNumber - i;
      return size;
    }),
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
  tap((event) => {
    console.log(event);
    moveDot(startingState.currentTick * SIZE_COMPLEXITY);
  }),
  scan(updateState, startingState),
  switchMap((state: State) => {
    console.log(state);
    setElementText(movingDot, state.score);
    setRandomColor(movingDot);

    return createCountdown(state.currentTick, state.tick_in_milliseconds);
  }),
  tap((value: number) => {
    setDotSize(value * SIZE_COMPLEXITY);

    console.log(value);
  }),
  takeWhile((value: number) => value > 0)
);

game$.subscribe(
  () => {},
  () => {},
  () => {
    setDotSize(0);

    setTimeout(() => {
      console.log('COMPLETED');
      happyEnd();
    }, 500);
  }
);
