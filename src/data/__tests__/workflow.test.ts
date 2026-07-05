import { describe, it, expect } from 'vitest';
import { workflowSteps } from '../workflow';
import type { WorkflowStep } from '@/types';

describe('workflowSteps', () => {
  it('exports an array with 4 steps', () => {
    expect(Array.isArray(workflowSteps)).toBe(true);
    expect(workflowSteps).toHaveLength(4);
  });

  it('each step has required fields', () => {
    workflowSteps.forEach((s: WorkflowStep) => {
      expect(s).toHaveProperty('step');
      expect(typeof s.step).toBe('number');
      expect(s).toHaveProperty('title');
      expect(s.title.length).toBeGreaterThan(0);
      expect(s).toHaveProperty('desc');
      expect(s.desc.length).toBeGreaterThan(0);
      expect(s).toHaveProperty('color');
      expect(s).toHaveProperty('borderColor');
    });
  });

  it('steps are numbered 1-4', () => {
    const steps = workflowSteps.map((s: WorkflowStep) => s.step).sort();
    expect(steps).toEqual([1, 2, 3, 4]);
  });
});
