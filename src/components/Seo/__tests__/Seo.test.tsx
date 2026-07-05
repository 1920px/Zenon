import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { Seo } from '../Seo';

describe('Seo', () => {
  it('renders without crashing', () => {
    render(
      <HelmetProvider>
        <Seo />
      </HelmetProvider>,
    );
    // Helmet renders to <head>, so we just verify no crash
    expect(document.title).toBeDefined();
  });
});
