const FIELD_SIZE = 800;

const random = () => Math.random() * FIELD_SIZE;

export const getElement = (id: string): HTMLElement =>
  document.getElementById(id) as HTMLElement;

export const setElementText = (elem: HTMLElement, text: string | number) => {
  elem.innerText = text.toString();
};

export const setRandomColor = (elem: HTMLElement) => {
  const randomColor = `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, '0')}`;
  elem.style.backgroundColor = randomColor;
};

export const movingDot = getElement('dot');

export const setDotSize = (size: number) => {
  (movingDot as HTMLElement).style.height = `${size}px`;
  (movingDot as HTMLElement).style.width = `${size}px`;
};

export const moveDot = (startDotSize: number) => {
  setDotSize(startDotSize);
  (
    movingDot as HTMLElement
  ).style.transform = `translate(${random()}px, ${random()}px)`;
};
