/* Extra reading passages. To add one, copy the { ... } block inside LIST.
   answer: 0 = A, 1 = B, 2 = C, 3 = D */
(function(){
const LIST=[
{
  "title": "Adjusting to a New Environment",
  "text": [
    "Studying in another place (out of hometown) can be very exciting but it can also be challenging as you adapt to new ways of doing things. Living in a new culture means a lot of changes in your life including absence from family and friends, meeting new friends and developing networks, learning new social customs and behaviors, experiencing a different climate and different foods.",
    "If you are feeling homesick or experience difficulty adjusting to a new way of life, it can be helpful to talk about it with someone. It is comforting to be able to talk to a friend and share your experiences. In the process, you learn a number of strategies to help you cope with the adjustment process.",
    "Adjusting to a new culture does not mean that you have to change your own values, but it is important to respect those of other people. When you find yourself in an unfamiliar situation, try to think of it as a new adventure. Allow yourself to be curious about the way things are perceived and done in this new environment. As a university student, you will be exposed to many new customs, habits and ideas. Try to avoid labeling them as \"good\" or \"bad\" according to the culture you are from. Remember that there may be parts of a culture you dislike or disapprove of, but these are part of a broader social system, and therefore make more sense inside that system.",
    "Since you will encounter unfamiliar rules and norms, observing how others are acting in situations can help you understand what behavior is expected of you. Pay attention to both the verbal and nonverbal communication of others in order to get a more complete picture of what is going on. Ask for help when you need it. Asking for assistance or an explanation does not have to be considered a sign of weakness. Understanding others and make yourself understood in a new language (or context) requires lots of rephrasing, repeating and clarification. It may be helpful to ask questions like \"as I understand it you are saying... Is that correct?\""
  ],
  "vocab": [
  {
    "w": "adapt",
    "m": "To change your habits so you fit a new situation."
  },
  {
    "w": "challenging",
    "m": "Difficult, and needing effort."
  },
  {
    "w": "culture",
    "m": "The way of life, customs and beliefs of a group of people."
  },
  {
    "w": "customs",
    "m": "Usual ways of doing things in a society."
  },
  {
    "w": "homesick",
    "m": "Feeling sad because you are away from home."
  },
  {
    "w": "comforting",
    "m": "Making you feel better when you are worried or sad."
  },
  {
    "w": "strategies",
    "m": "Plans or methods for reaching a goal."
  },
  {
    "w": "cope",
    "m": "To deal successfully with something difficult."
  },
  {
    "w": "values",
    "m": "Beliefs about what is right and important."
  },
  {
    "w": "curious",
    "m": "Wanting to know or learn about something."
  },
  {
    "w": "perceived",
    "m": "Seen or understood in a certain way."
  },
  {
    "w": "disapprove",
    "m": "To think that something is wrong or bad."
  },
  {
    "w": "encounter",
    "m": "To meet or experience something."
  },
  {
    "w": "norms",
    "m": "Accepted rules of behavior."
  },
  {
    "w": "nonverbal",
    "m": "Without words, such as gestures and facial expressions."
  },
  {
    "w": "assistance",
    "m": "Help or support."
  },
  {
    "w": "rephrasing",
    "m": "Saying something again in different words."
  },
  {
    "w": "clarification",
    "m": "An explanation that makes something easier to understand."
  }
],
  "questions": [
    {
      "q": "According to the passage, adjusting to a new culture does not mean that you have to change your own values.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explanation": "Paragraph 3 says this directly, and adds that you should respect other people's values."
    },
    {
      "q": "In \"try to think of it as a new adventure\" (paragraph 3), \"it\" refers to:",
      "options": [
        "the unfamiliar situation",
        "the new adventure",
        "your own values",
        "the new culture you are from"
      ],
      "answer": 0,
      "explanation": "The sentence starts with \"When you find yourself in an unfamiliar situation\"."
    },
    {
      "q": "In \"Try to avoid labeling them as good or bad\" (paragraph 3), \"them\" refers to:",
      "options": [
        "classification of our domestic culture",
        "the students of university",
        "many new customs, habits and ideas",
        "good and bad culture"
      ],
      "answer": 2,
      "explanation": "\"Them\" points back to the plural nouns in the sentence before."
    },
    {
      "q": "In \"Ask for help when you need it\" (paragraph 4), \"it\" refers to:",
      "options": [
        "picture",
        "help",
        "you",
        "behavior"
      ],
      "answer": 1,
      "explanation": "\"It\" replaces the noun \"help\"."
    },
    {
      "q": "The word \"adapt\" (paragraph 1) means:",
      "options": [
        "Familiarize",
        "Accustom",
        "Adjust",
        "All of these"
      ],
      "answer": 3,
      "explanation": "All three words mean getting used to something new."
    },
    {
      "q": "The word \"comforting\" (paragraph 2) is closest in meaning to:",
      "options": [
        "Inconvenient",
        "Irrelevant",
        "Make you happy",
        "Connected"
      ],
      "answer": 2,
      "explanation": "Something comforting makes you feel better."
    },
    {
      "q": "The word \"curious\" (paragraph 3) means:",
      "options": [
        "Concerned to know",
        "Disregarded",
        "Lack of willing",
        "Uninterested"
      ],
      "answer": 0,
      "explanation": "A curious person wants to know and learn."
    }
  ]
}
];
const c=window.ENG_CONTENT=window.ENG_CONTENT||{};
c.reading=(Array.isArray(c.reading)?c.reading:[]).concat(LIST);
})();
