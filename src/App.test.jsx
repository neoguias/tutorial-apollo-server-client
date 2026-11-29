import { render, screen } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing/react';
import { expect, it } from 'vitest';

import App, { NOMBRE } from './App';

const mocks = [
  {
    request: { query: NOMBRE },
    result: { data: { nombre: 'Edu Lazaro' } },
  },
];

it('muestra el nombre que devuelve el servidor', async () => {
  render(
    <MockedProvider mocks={mocks}>
      <App />
    </MockedProvider>
  );

  expect(screen.getByText('Cargando...')).toBeInTheDocument();
  expect(await screen.findByText('Edu Lazaro')).toBeInTheDocument();
});
