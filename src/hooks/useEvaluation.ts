import { useState, useCallback } from 'react';
import { EvaluationState, DocumentInfo, EvaluationResult } from '@/types/evaluation';
import { generateMockEvaluation, getRandomProfileIndex, moduleDefinitions } from '@/data/mockData';

const STEP_DURATIONS = {
  parsing: 2000,
  extracting: 1000,
  evaluating: 3000, // per module
  generating: 2000,
};

export function useEvaluation() {
  const [state, setState] = useState<EvaluationState>({
    status: 'idle',
    currentModuleIndex: -1,
    progress: 0,
    document: null,
    result: null,
  });

  const startEvaluation = useCallback(async (file: File) => {
    const documentInfo: DocumentInfo = {
      id: `DOC-${Date.now()}`,
      name: file.name,
      size: file.size,
      uploadedAt: new Date(),
      sections: {
        section_1: 'Project Title: AI-Powered Mining Safety System',
        section_2: 'Executive Summary: This proposal outlines a comprehensive approach...',
        section_3: 'Problem Statement: Current mining operations lack standardized safety protocols...',
        section_4: 'Proposed Solution: Development of an integrated monitoring and analysis platform...',
        section_5: 'Methodology: The project will follow a phased approach...',
        section_6: 'Expected Outcomes: Reduced accidents, improved compliance...',
        section_7: 'Timeline: 24 months with quarterly milestones...',
        section_8: 'Team: Experienced researchers and industry experts...',
        section_9: 'Budget: ₹455 lakhs with detailed breakdown...',
      },
    };

    setState({
      status: 'parsing',
      currentModuleIndex: -1,
      progress: 0,
      document: documentInfo,
      result: null,
    });

    // Parsing step
    await delay(STEP_DURATIONS.parsing);
    setState(prev => ({ ...prev, status: 'extracting', progress: 10 }));

    // Extracting step
    await delay(STEP_DURATIONS.extracting);
    setState(prev => ({ ...prev, status: 'evaluating', progress: 15, currentModuleIndex: 0 }));

    // Evaluate each module
    for (let i = 0; i < moduleDefinitions.length; i++) {
      setState(prev => ({ ...prev, currentModuleIndex: i, progress: 15 + (i * 12) }));
      await delay(STEP_DURATIONS.evaluating);
    }

    // Generating final report
    setState(prev => ({ ...prev, status: 'generating', progress: 90, currentModuleIndex: -1 }));
    await delay(STEP_DURATIONS.generating);

    // Complete
    const profileIndex = getRandomProfileIndex();
    const result = generateMockEvaluation(file.name, profileIndex);
    
    setState({
      status: 'completed',
      currentModuleIndex: -1,
      progress: 100,
      document: documentInfo,
      result,
    });

    return result;
  }, []);

  const reset = useCallback(() => {
    setState({
      status: 'idle',
      currentModuleIndex: -1,
      progress: 0,
      document: null,
      result: null,
    });
  }, []);

  const loadSampleEvaluation = useCallback((result: EvaluationResult) => {
    setState({
      status: 'completed',
      currentModuleIndex: -1,
      progress: 100,
      document: {
        id: `DOC-${Date.now()}`,
        name: result.documentName,
        size: 2457600, // Mock size
        uploadedAt: result.evaluationDate,
        sections: {},
      },
      result,
    });
  }, []);

  return {
    state,
    startEvaluation,
    reset,
    loadSampleEvaluation,
  };
}

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
