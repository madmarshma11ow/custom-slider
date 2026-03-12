document.addEventListener('DOMContentLoaded', () => {
  const leftBtn = document.querySelector('.slider-content__left-btn');
  const rightBtn = document.querySelector('.slider-content__right-btn');
  let translateXValue = 435;

  function changeImg(btn) {
    const images = [...document.querySelectorAll('.slider__image')];
    const scaledImage = document.querySelector('.slider__image--scaled');
    const dots = [...document.querySelectorAll('.mini-slider__dot')];
    const activeDot = document.querySelector('.mini-slider__dot--active');
    if (btn === 'left') {
      if (scaledImage === images[images.length - 1]) {
        return;
      }
      scaledImage.classList.remove('slider__image--scaled');
      scaledImage.nextElementSibling.classList.add('slider__image--scaled');
      activeDot.classList.remove('mini-slider__dot--active');
      activeDot.nextElementSibling.classList.add('mini-slider__dot--active');
      translateXValue -= 175;
    } else if (btn === 'right') {
      if (scaledImage === images[0]) {
        return;
      }
      scaledImage.classList.remove('slider__image--scaled');
      scaledImage.previousElementSibling.classList.add('slider__image--scaled');
      activeDot.classList.remove('mini-slider__dot--active');
      activeDot.previousElementSibling.classList.add('mini-slider__dot--active');
      translateXValue += 175;
    }
    images.forEach(
      (img) => (img.style.transform = `translateX(${translateXValue}px)`),
    );
  }

  leftBtn.addEventListener('click', () => {
    changeImg('left');
  });

  rightBtn.addEventListener('click', () => {
    changeImg('right');
  });
});
