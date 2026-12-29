/// <reference path="./global.d.ts" />
//@ts-check

/**
 * Implement the functions needed to solve the exercise here.
 * Do not forget to export them so they are available for the
 * tests. Here an example of the syntax as reminder:
 *
 * export function yourFunction(...) {
 *   ...
 * }
 */

/**
 * @param {number} restTime
 * @return {string}
 */
export const cookingStatus = (restTime = -1) => {
  if (restTime === -1) return "You forgot to set the timer.";
  if (restTime === 0) return "Lasagna is done.";
  return "Not done, please wait.";
};

/**
 * @param {number[]} layers
 * @param {number} time
 * @return {number}
 */
export const preparationTime = (layers, time = 2) => {
  return layers.length * time;
};

/**
 * @param {string[]} layersSauceNoodles
 * @returns {Record<string,number>}
 */
export const quantities = (layersSauceNoodles) => {
  let noodles = 0,
    sauce = 0;

  layersSauceNoodles.forEach((i) => {
    if (i === "noodles") noodles += 50;
    else if (i === "sauce") sauce += 0.2;
  });

  return { noodles, sauce };
};

/**
 * @param {string[]} friendsList
 * @param {string[]} myList
 */
export const addSecretIngredient = (friendsList, myList) => {
  myList.push(friendsList[friendsList.length - 1]);
};

/**
 * @param {Record<string, number>} recipe
 * @param {number} portions
 * @returns {Record<string, number>}
 */
export const scaleRecipe = (recipe, portions) => {
  const newRecipe = { ...recipe };
  for (const valor of Object.keys(newRecipe)) newRecipe[valor] *= portions / 2;
  return newRecipe;
};
