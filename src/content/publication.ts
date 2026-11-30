export type Publication<T> =
  { status: "public"; value: T } | { status: "draft"; value: T };

export function published<T>(records: readonly Publication<T>[]): T[] {
  return records.flatMap((record) =>
    record.status === "public" ? [record.value] : [],
  );
}

export function publicValue<T>(record: Publication<T> | null): T | null {
  return record?.status === "public" ? record.value : null;
}

if (import.meta.vitest) {
  const { test, expect } = import.meta.vitest;

  test("selects public values in their original order", () => {
    expect(
      published([
        { status: "public", value: "first" },
        { status: "draft", value: "held" },
        { status: "public", value: "last" },
      ]),
    ).toEqual(["first", "last"]);
  });

  test("returns no values when the input is empty or entirely draft", () => {
    expect(published([])).toEqual([]);
    expect(published([{ status: "draft", value: "held" }])).toEqual([]);
  });

  test("exposes single-value fields only after approval", () => {
    const value = {
      label: "Contact or document",
      href: "https://example.test/review",
    };
    expect(publicValue({ status: "draft", value })).toBeNull();
    expect(publicValue(null)).toBeNull();
    expect(publicValue({ status: "public", value })).toBe(value);
  });
}
