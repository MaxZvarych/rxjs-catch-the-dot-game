const FIELD_SIZE = 800;

const random = () => Math.random() * FIELD_SIZE;
export const getElement = (id) => document.getElementById(id);
export const setElementText = (elem, text) =>
  (elem.innerText = text.toString());

export const setRandomColor = (elem) => {
  const randomColor = `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, '0')}`;
  elem.style.backgroundColor = randomColor;
};

export const movingDot = getElement('dot');

export const setDotSize = (size) => {
  movingDot.style.height = `${size}px`;
  movingDot.style.width = `${size}px`;
};
export const moveDot = (startDotSize: number) => {
  setDotSize(startDotSize);
  movingDot.style.transform = `translate(${random()}px, ${random()}px)`;
};
