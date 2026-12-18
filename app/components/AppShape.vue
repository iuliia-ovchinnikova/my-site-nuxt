<template>
      <section class="shape">
    <div class="cover__glare">
      <div class="blic2"></div>

      <div class="shape__header">
        <h2 class="shape__title part-obo">СВЯЖИСЬ</h2>
        <h2 class="shape__title2 part-mne">СО МНОЙ</h2>
      </div>

      <div class="shape__content-form">
      <form id="contact-form" class="shape__form" action="https://formspree.io/f/xrpgodvd" method="POST" data-fs-form>
        <div class="shape__form-group">
          <h3 class="shape__form-header">Оставить заявку</h3>
          <label for="name" class="shape__form-label"></label>
          <input type="text" id="name" name="name" placeholder="Имя*" required class="shape__form-input">
        </div>

        <div class="shape__form-group">
          <label for="tel" class="shape__form-label"></label>
          <input type="tel" id="phone" name="tel" placeholder="Номер телефона*" required class="shape__form-input">
        </div>

        <div class="shape__form-group">
          <label for="message" class="shape__form-label"></label>
          <textarea id="message" name="message" rows="5" placeholder="Задай вопрос" required
            class="shape__form-input2"></textarea>
        </div>

        <button type="submit" class="shape__form-btn" data-fs-submit-btn>Отправить</button>
      </form>
      </div>
      <!-- Модальное окно успеха -->
      <div id="success-modal" style="
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 9999;
  background-color: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(8px);
  justify-content: center;
  align-items: center;
">
  <div style="
    background: rgba(20, 20, 25, 0.98);
    box-shadow: 0 0 50px rgba(142, 1, 36, 0.8);
    border-radius: 24px;
    padding: 40px;
    text-align: center;
    color: #ffffff;
    max-width: 400px;
    width: 100%;
  ">
          <h3 style="margin: 0 0 15px 0; font-size: 24px; color: #fff;">Спасибо!</h3>
          <p style="margin: 0 0 30px 0; color: #aaa; font-size: 16px;">
            Ваша заявка успешно отправлена.<br>
            Скоро мы с вами свяжемся.
          </p>
          <button id="close-modal" type="button" style="
      background: #8E0124;
      color: white;
      border: none;
      padding: 12px 32px;
      border-radius: 50px;
      font-size: 16px;
      cursor: pointer;
      box-shadow: 0 0 20px #8E0124;
      transition: transform 0.2s, box-shadow 0.2s;
    " onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 0 30px #8E0124'"
            onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 0 20px #8E0124'">
            Закрыть
          </button>
        </div>
      </div>

    </div>

  </section>
</template>
<style lang="less">

</style>