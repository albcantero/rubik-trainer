import { beginnerSteps } from './data/steps.js';
import { createCaseCard } from './ui/case-card.js';

const section = document.querySelector('#learn');

beginnerSteps[0].cases.forEach((stepCase) => section.append(createCaseCard(stepCase)));