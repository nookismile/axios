document.addEventListener('DOMContentLoaded', () => {

const API_URL = 'https://icherniakov.ru/yt-course/account/test_accounts';

// Then
  const result = document.querySelector('.js-result');

  axios.get(API_URL)
    .then((response) => {
      result.textContent = JSON.stringify(
        response.data, 
        null, 
        2);
    })
    .catch((error) => {
      result.textContent = String(error);
    });

  // Async/await
  const resultAsync = document.querySelector('.js-result');

  (async function fetchWithAwait() {
    try {
      const response = await axios.get(API_URL);
      resultAsync.textContent = JSON.stringify(
        response.data, 
        null, 
        2);
    } catch (error) {
        resultAsync.textContent = String(error);
    }
  })();
});


