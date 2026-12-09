export const createCaseCard = (caseData) => {
  const title = document.createElement('h4');
  title.textContent = caseData.name;

  const algorithm = document.createElement('code');
  algorithm.textContent = caseData.algorithm;

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';

  const label = document.createElement('label');
  label.append(checkbox, ' Lo he aprendido');

  const card = document.createElement('article');
  card.append(title, algorithm, label);

  return card;
};
