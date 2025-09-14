
// A simplified mock of Burmese astrology calculations.
// In a real application, this would be a more complex engine.

const getDayOfWeek = (birthday: string): number => {
  // Adding 'T00:00:00' ensures the date is interpreted in the local timezone consistently
  return new Date(`${birthday}T00:00:00`).getDay(); // Sunday - 0, Monday - 1, ...
};

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Compatibility matrix (simplified for demonstration)
// 0: Sunday, 1: Monday, 2: Tuesday, 3: Wednesday, 4: Thursday, 5: Friday, 6: Saturday
const compatibilityMatrix: { [key: number]: { [key: number]: { score: number; text: string } } } = {
  0: { // Sunday
    0: { score: 85, text: "A powerful and radiant match, though leadership clashes may occur." },
    1: { score: 95, text: "Excellent match. Sunday's authority is balanced by Monday's charm." },
    2: { score: 60, text: "A challenging pairing. Sunday's pride can clash with Tuesday's impulsiveness." },
    3: { score: 75, text: "A good intellectual connection, but emotional needs may differ." },
    4: { score: 90, text: "A very supportive and prosperous relationship." },
    5: { score: 80, text: "A creative and passionate duo, full of life and energy." },
    6: { score: 50, text: "A difficult match. Saturday's seriousness can dampen Sunday's spirit." }
  },
  1: { // Monday
    1: { score: 80, text: "A deeply emotional and caring connection, but can be prone to mood swings." },
    2: { score: 70, text: "An interesting dynamic. Monday's sensitivity can soothe Tuesday's fire." },
    3: { score: 92, text: "A harmonious and communicative partnership." },
    4: { score: 78, text: "A nurturing and stable bond." },
    5: { score: 98, text: "An almost perfect romantic and artistic connection. True soulmates." },
    6: { score: 65, text: "Monday's emotional nature might struggle with Saturday's stoicism." }
  },
  2: { // Tuesday
    2: { score: 70, text: "A passionate but potentially volatile relationship. Full of energy." },
    3: { score: 60, text: "Communication challenges may arise between logic and passion." },
    4: { score: 88, text: "A powerful duo that can achieve great things together." },
    5: { score: 75, text: "A fiery and attractive pairing, but requires patience." },
    6: { score: 82, text: "A relationship built on mutual respect and determination." }
  },
  3: { // Wednesday
    3: { score: 85, text: "A meeting of minds. Great communication and shared interests." },
    4: { score: 94, text: "An expansive and intellectually stimulating relationship." },
    5: { score: 85, text: "A charming and sociable couple that enjoys life." },
    6: { score: 70, text: "A practical but sometimes emotionally distant connection." }
  },
  4: { // Thursday
    4: { score: 90, text: "A generous and optimistic partnership with a shared vision for the future." },
    5: { score: 70, text: "Different values may lead to friction, but there's potential for growth." },
    6: { score: 80, text: "A stable and responsible pairing built on solid ground." }
  },
  5: { // Friday
    5: { score: 95, text: "A beautiful and harmonious relationship filled with love and artistry." },
    6: { score: 75, text: "An interesting 'opposites attract' dynamic that can be very rewarding." }
  },
  6: { // Saturday
    6: { score: 88, text: "A serious, committed, and enduring partnership based on loyalty." }
  }
};

// Make the matrix symmetric
for (let i = 0; i < 7; i++) {
  for (let j = i + 1; j < 7; j++) {
    if (compatibilityMatrix[i] && compatibilityMatrix[i][j]) {
      if (!compatibilityMatrix[j]) compatibilityMatrix[j] = {};
      compatibilityMatrix[j][j] = compatibilityMatrix[i][i]; // Handle diagonal for subsequent loops
      compatibilityMatrix[j][i] = compatibilityMatrix[i][j];
    }
  }
}

export const getCompatibility = (birthday1: string, birthday2: string): { score: number; analysis: string } => {
  if (!birthday1 || !birthday2) {
    return { score: 0, analysis: "Please provide both birthdays." };
  }
  const day1 = getDayOfWeek(birthday1);
  const day2 = getDayOfWeek(birthday2);
  
  const result = compatibilityMatrix[day1][day2];
  
  const analysis = `The first partner was born on a ${dayNames[day1]}, and the second on a ${dayNames[day2]}. ${result.text}`;

  return {
    score: result.score,
    analysis,
  };
};
