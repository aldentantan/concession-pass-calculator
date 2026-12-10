import assert from "node:assert/strict";
import { after, test } from "node:test";
import fs from "node:fs/promises";
import path from "node:path";
import sql from "../src/db";
import { concessionFareCalcService } from "../src/services/concessionFareCalculatorService";
import { pdfParserService } from "../src/services/pdfParserService";

const statementPath = path.resolve(
  __dirname,
  "fixtures/SimplyGo Statement Sep 2026 2249.pdf",
);

// Recorded journey charges read from the PDF, in chronological order, in cents.
// These are actual charges, including transfers/discounts, not calculator output.
// Charges for the separately listed transfers on 14 and 22 Sep are combined.
const expectedJourneyCharges: Record<string, number[]> = {
  "01 Sep 2026": [182, 182],
  "05 Sep 2026": [128, 128],
  "07 Sep 2026": [182, 182],
  "08 Sep 2026": [182, 182],
  "09 Sep 2026": [182, 182],
  "10 Sep 2026": [138, 128, 186],
  "11 Sep 2026": [128],
  "12 Sep 2026": [211, 230],
  "14 Sep 2026": [128, 182],
  "15 Sep 2026": [182, 182],
  "16 Sep 2026": [182, 182],
  "17 Sep 2026": [128, 182],
  "18 Sep 2026": [182, 175],
  "19 Sep 2026": [128, 128, 190],
  "20 Sep 2026": [202, 207],
  "21 Sep 2026": [182, 182],
  "22 Sep 2026": [182, 190],
  "24 Sep 2026": [182, 182],
  "25 Sep 2026": [128, 128],
  "28 Sep 2026": [128, 182],
  "29 Sep 2026": [182, 182],
};

after(async () => {
  await sql.end({ timeout: 5 });
});

test("September 2026 statement preserves recorded fares during concession calculations", async () => {
  const buffer = await fs.readFile(statementPath);
  const { month, year, dayGroups } = await pdfParserService.parsePdf(buffer);
  const journeys = dayGroups.flatMap((dayGroup) => dayGroup.journeys);
  const actualJourneyCharges = () => Object.fromEntries(
    dayGroups.map((dayGroup) => [
      dayGroup.date,
      dayGroup.journeys.map((journey) => {
        assert.equal(journey.fareSource, "statement");
        assert.notEqual(journey.statementFare, null);
        return toCents(journey.statementFare!);
      }),
    ]),
  );
  const statementTotal = () => dayGroups.reduce(
    (sum, dayGroup) => sum + toCents(dayGroup.totalFare),
    0,
  );

  assert.equal(month, "Sep");
  assert.equal(year, 2026);
  assert.equal(dayGroups.length, 21);
  assert.equal(journeys.length, 43);
  assert.equal(journeys.flatMap((journey) => journey.trips).length, 74);
  assert.deepEqual(actualJourneyCharges(), expectedJourneyCharges);
  assert.equal(statementTotal(), 7323);
  assert.ok(
    dayGroups.find((dayGroup) => dayGroup.date === "14 Sep 2026")
      ?.journeys[0].trips.some((trip) => trip.type === "mrt" && toCents(trip.fare) === 0),
    "The linked 14 Sep journey must retain the PDF's zero-charge MRT trip",
  );

  for (const journey of journeys) {
    assert.equal(
      toCents(journey.totalFare),
      toCents(journey.statementFare!),
      `${journey.startLocation} -> ${journey.endLocation}`,
    );
    assert.equal(
      toCents(journey.trips.reduce((sum, trip) => sum + trip.fare, 0)),
      toCents(journey.statementFare!),
    );
  }

  const tripCharges = journeys.map((journey) => journey.trips.map((trip) => trip.fare));
  await concessionFareCalcService.calculateFaresOnConcession(dayGroups, "adult");

  // Alternative fares must not overwrite the PDF's actual recorded charges.
  assert.deepEqual(actualJourneyCharges(), expectedJourneyCharges);
  assert.equal(statementTotal(), 7323);
  assert.deepEqual(journeys.map((journey) => journey.trips.map((trip) => trip.fare)), tripCharges);
});

function toCents(value: number): number {
  return Math.round(value * 100);
}
