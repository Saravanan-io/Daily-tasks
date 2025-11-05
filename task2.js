
const Scene1 = (char1, char2, char3) => {
  const recap = "Scene 1: The Emperor's Reign";
  const str = `${char1} now rules KGF with an iron fist, expanding his empire across India. ${char2}, the prime minister, sees ${char1} as a threat to the nation's stability and secretly plots with ${char3}, a powerful international adversary, to bring down the KGF empire.`;

  return `${recap}\n${str} The king has built his kingdom, but now the world wants to destroy it.`;
};




const Scene2 = (char1, char2, char3) => {
  const heading = "Scene 2: The Adversary from Dubai";
  const str = `${char1} meets ${char2}, the ruthless business tycoon from Dubai who controls India's gold imports. When ${char1} refuses to bow down, ${char2} declares war. Meanwhile, ${char3}, an assassin with a personal vendetta, arrives in KGF to eliminate ${char1}.`;

  return `${heading}\n${str} When two mountains collide, the earth trembles.`;
};




const Scene3 = (char1, char2, char3, char4, char5) => {
  const heading = "Scene 3: The Ultimate Betrayal";
  const str = `${char1} faces attacks from all sides - ${char2}'s mercenaries, ${char3}'s political conspiracies, and ${char4}'s assassination attempts. In a shocking twist, ${char5}, ${char1}'s most trusted ally, betrays him for a greater share of the empire, leading to a devastating ambush.`;

  return `${heading}\n${str} The throne built on loyalty is shaken by betrayal.`;
};




const Scene4 = (char1, char2) => {
  const heading = "Scene 4: The Legend's Sacrifice";
  const str = `In the epic final battle, ${char1} confronts ${char2} on a massive warship. After an earth-shattering fight, ${char1} emerges victorious but mortally wounded. As the nation watches, ${char1} chooses to sink with his golden throne, becoming an immortal legend rather than a captured king.`;

  return `${heading}\n${str} The king died as he lived - ruling until his last breath.`;
};

export default Scene1;
export {Scene2,Scene3,Scene4};