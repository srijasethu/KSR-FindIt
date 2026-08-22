/**
 * Time Proximity Matcher
 * 
 * Evaluates the chronological correlation between the lost incident date/time
 * and the found incident date/time.
 */

/**
 * Computes time proximity score and descriptive summary.
 * 
 * @param {string} lostDate - YYYY-MM-DD
 * @param {string} lostTime - e.g. "10:30 AM" or "10:30"
 * @param {string} foundDate - YYYY-MM-DD
 * @param {string} foundTime - e.g. "11:00 AM" or "11:00"
 * @returns {{ score: number, timeDifferenceText: string }}
 */
export function scoreTimeProximity(lostDate, lostTime, foundDate, foundTime) {
  let score = 0.5;
  let timeDifferenceText = 'Reported recently';

  if (!lostDate || !foundDate) {
    return { score: 0.5, timeDifferenceText };
  }

  const isSameDate = lostDate === foundDate;

  if (isSameDate) {
    score = 0.90;
    timeDifferenceText = 'Reported on the same day';

    if (lostTime && foundTime) {
      score = 0.98;
      timeDifferenceText = `Lost around ${lostTime} • Found around ${foundTime}`;
    }
  } else {
    const d1 = new Date(lostDate).getTime();
    const d2 = new Date(foundDate).getTime();

    if (!isNaN(d1) && !isNaN(d2)) {
      const diffDays = Math.abs(d1 - d2) / (1000 * 60 * 60 * 24);

      if (diffDays <= 2) {
        score = 0.75;
        timeDifferenceText = `Reported within ${Math.ceil(diffDays)} day(s)`;
      } else if (diffDays <= 7) {
        score = 0.50;
        timeDifferenceText = 'Reported within the same week';
      } else {
        score = 0.20;
        timeDifferenceText = 'Reported more than a week apart';
      }
    }
  }

  return { score, timeDifferenceText };
}
