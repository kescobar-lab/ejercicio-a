const form = document.querySelector('#temperature-form');
const input = document.querySelector('#celsius');
const errorMessage = document.querySelector('#error-message');
const emptyState = document.querySelector('#empty-state');
const resultContent = document.querySelector('#result-content');
const statePill = document.querySelector('#state-pill');
const stateVisual = document.querySelector('#state-visual');
const waterState = document.querySelector('#water-state');
const celsiusResult = document.querySelector('#celsius-result');
const fahrenheitResult = document.querySelector('#fahrenheit-result');
const stateDescription = document.querySelector('#state-description');

const states = {
  solid: {
    name: 'Sólido',
    description: 'Por debajo de 0 °C, el agua se congela y se encuentra en forma de hielo.'
  },
  freezing: {
    name: 'Solidificación',
    description: 'A 0 °C, el agua está en su punto de congelación y puede coexistir como hielo y líquido.'
  },
  liquid: {
    name: 'Líquido',
    description: 'Entre 0 °C y 100 °C, el agua se mantiene en estado líquido a presión atmosférica normal.'
  },
  boiling: {
    name: 'Ebullición',
    description: 'A 100 °C, el agua alcanza su punto de ebullición y pasa de líquido a vapor.'
  },
  gas: {
    name: 'Gaseoso',
    description: 'Por encima de 100 °C, el agua se encuentra en estado gaseoso como vapor de agua.'
  }
};

function getWaterState(celsius) {
  if (celsius < 0) return { key: 'solid', ...states.solid };
  if (celsius === 0) return { key: 'freezing', ...states.freezing };
  if (celsius < 100) return { key: 'liquid', ...states.liquid };
  if (celsius === 100) return { key: 'boiling', ...states.boiling };
  return { key: 'gas', ...states.gas };
}

function formatTemperature(value) {
  return new Intl.NumberFormat('es-GT', { maximumFractionDigits: 2 }).format(value);
}

function convertTemperature(value) {
  const celsius = Number(value);
  if (value.trim() === '' || !Number.isFinite(celsius)) {
    errorMessage.textContent = 'Escribe una temperatura válida para continuar.';
    input.setAttribute('aria-invalid', 'true');
    input.focus();
    return;
  }

  errorMessage.textContent = '';
  input.removeAttribute('aria-invalid');
  const fahrenheit = (celsius * 9 / 5) + 32;
  const state = getWaterState(celsius);

  emptyState.hidden = true;
  resultContent.hidden = false;
  statePill.textContent = '°F';
  waterState.textContent = state.name;
  celsiusResult.textContent = `${formatTemperature(celsius)} °C`;
  fahrenheitResult.textContent = `${formatTemperature(fahrenheit)} °F`;
  stateDescription.textContent = state.key === 'liquid' ? '' : state.description;
  stateVisual.className = 'state-visual';
  if (state.key === 'solid' || state.key === 'freezing') stateVisual.classList.add('solid');
  if (state.key === 'gas' || state.key === 'boiling') stateVisual.classList.add('gas');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  convertTemperature(input.value);
});

input.addEventListener('input', () => {
  if (errorMessage.textContent) {
    errorMessage.textContent = '';
    input.removeAttribute('aria-invalid');
  }
});

document.querySelectorAll('[data-temperature]').forEach((button) => {
  button.addEventListener('click', () => {
    input.value = button.dataset.temperature;
    convertTemperature(input.value);
  });
});
