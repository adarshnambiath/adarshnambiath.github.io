'use client';

import { useState } from 'react';
import { DailyDrawing } from '@/types/content';
import { favoriteDrawings } from '@/data/favoriteDrawings';

const favoriteSet = new Set(favoriteDrawings);
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const WEEKDAYS = [
  { key: 'su', label: 'Su' },
  { key: 'mo', label: 'Mo' },
  { key: 'tu', label: 'Tu' },
  { key: 'we', label: 'We' },
  { key: 'th', label: 'Th' },
  { key: 'fr', label: 'Fr' },
  { key: 'sa', label: 'Sa' },
];

function formatDate(dateString: string) {
  const [year, month, day] = dateString.split('-');
  return `${day}-${month}-${year}`;
}

export function DailyDrawingClient({
  
  items,
}: {
  items: DailyDrawing[];
}) {
//   console.log("DailyDrawingClient rendered");
// console.log(items.length);
// console.log(items[0]);
  const [selectedDrawing, setSelectedDrawing] =
    useState<DailyDrawing | null>(null);

  const drawingsMap = new Map(
    items.map((item) => [item.date, item])
  );

  const parseDate = (dateString: string) => {
    const [year, month, day] = dateString.split('-').map(Number);
    return new Date(Date.UTC(year, month - 1, day));
  };

  const START_DATE = items.length > 0
    ? parseDate(items[0].date)
    : new Date(Date.UTC(2025, 10, 16));

  const END_DATE = items.length > 0
    ? parseDate(items[items.length - 1].date)
    : new Date(Date.UTC(2026, 10, 15));

  const months: {
    key: string;
    title: string;
    cells: {
      date: string | null;
      dayNumber: number | null;
    }[];
  }[] = [];

  let currentMonth = new Date(
    Date.UTC(
      START_DATE.getUTCFullYear(),
      START_DATE.getUTCMonth(),
      1
    )
  );

  while (currentMonth <= END_DATE) {
    const year = currentMonth.getUTCFullYear();
    const month = currentMonth.getUTCMonth();

    const firstDay = new Date(
      Date.UTC(year, month, 1)
    );

    const lastDay = new Date(
      Date.UTC(year, month + 1, 0)
    );

    const cells: {
      date: string | null;
      dayNumber: number | null;
    }[] = [];

    for (
      let i = 0;
      i < firstDay.getUTCDay();
      i++
    ) {
      cells.push({
        date: null,
        dayNumber: null,
      });
    }

    for (
      let day = 1;
      day <= lastDay.getUTCDate();
      day++
    ) {
      const date = new Date(
        Date.UTC(year, month, day)
      );

      if (
        date >= START_DATE &&
        date <= END_DATE
      ) {
        cells.push({
          date:
            date
              .toISOString()
              .split('T')[0],
          dayNumber: day,
        });
      } else {
        cells.push({
          date: null,
          dayNumber: day,
        });
      }
    }

    while (cells.length % 7 !== 0) {
      cells.push({
        date: null,
        dayNumber: null,
      });
    }

    months.push({
      key: `${year}-${month}`,
      title: `${MONTH_NAMES[month]} ${year}`,
      cells,
    });

    currentMonth = new Date(
      Date.UTC(year, month + 1, 1)
    );
  }

  return (
    <>
      <div className="mb-10">
        <div className="flex items-center gap-3">
          <span className="text-3xl font-medium">
            274
          </span>

          <span className="text-neutral-500">
            drawings done
          </span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {months.map((month) => (
          <div
            key={month.key}
            className="
              rounded-xl
              border
              border-neutral-800
              p-4
              min-w-0
            "
          >
            <h3 className="mb-4 text-lg font-medium">
              {month.title}
            </h3>

            <div className="grid grid-cols-7 gap-1.5 mb-3">
              {WEEKDAYS.map((day) => (
                <div
                  key={day.key}
                  className="
                    text-center
                    text-xs
                    text-neutral-500
                    font-medium
                  "
                >
                  {day.label}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {month.cells.map(
                (cell, index) => {
                  if (
                    cell.dayNumber === null
                  ) {
                    return (
                      <div
                        key={`empty-${index}`}
                        className="aspect-square"
                      />
                    );
                  }

                  const drawing =
                    cell.date
                      ? drawingsMap.get(
                          cell.date
                        )
                      : undefined;

                  const hasDrawing =
  !!drawing;

const isFavorite =
  drawing &&
  favoriteSet.has(
    drawing.drawingNumber
  );

                  return (
                    <div
                      key={`${month.key}-${index}`}
                      className="relative group"
                    >
                      <button
                        onClick={() =>
                          drawing &&
                          setSelectedDrawing(
                            drawing
                          )
                        }
                        className={`
  w-full
  aspect-square
  rounded-md
  flex
  items-center
  justify-center
  text-[11px]
  font-medium
  border
  transition-all
  duration-200
  hover:cursor-pointer
  ${
    isFavorite
      ? `
        bg-blue-400
        text-white
        hover:bg-blue-300
        shadow-md
        border-none
      `
      : hasDrawing
      ? `
        bg-neutral-200
        text-black
        border-neutral-300
        hover:bg-white
        dark:bg-neutral-200
        dark:text-black
      `
      : `
        bg-neutral-950
        text-neutral-600
        border-neutral-800
      `
  }
`}
                      >
                        {cell.dayNumber}
                      </button>

                      {drawing && (
                        <div
                          className="
                            absolute
                            bottom-full
                            left-1/2
                            -translate-x-1/2
                            mb-2
                            opacity-0
                            group-hover:opacity-100
                            transition-opacity
                            pointer-events-none
                            z-9999
                            bg-neutral-900
                            text-white
                            rounded-lg
                            p-3
                            shadow-2xl
                            whitespace-nowrap
                          "
                        >
                          <p className="text-xs mb-2">
  {isFavorite && (
    <>
      *
      <br />
    </>
  )}

  Drawing #
  {drawing.drawingNumber}

  <br />

  {formatDate(drawing.date)}
</p>

                          <div className="w-20 h-20 rounded overflow-hidden">
  <img
    src={drawing.src}
    alt={drawing.date}
    className="w-full h-full object-cover"
  />
</div>
                        </div>
                      )}
                    </div>
                  );
                }
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedDrawing && (
        <div
          className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center
            p-4
            bg-black/60
            backdrop-blur-sm
          "
          onClick={() =>
            setSelectedDrawing(null)
          }
        >
          <div
            className="
              bg-white
              dark:bg-neutral-950
              p-4
              rounded-xl
              shadow-2xl
              max-w-5xl
              w-full
              max-h-[90vh]
              flex
              flex-col
            "
            onClick={(e) =>
              e.stopPropagation()
            }
          >
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xl font-medium">
                  Drawing #
                  {
                    selectedDrawing.drawingNumber
                  }
                </h3>

                <p className="text-sm text-neutral-500">
                  {formatDate(
                    selectedDrawing.date
                  )}
                </p>
              </div>

              <button
                onClick={() =>
                  setSelectedDrawing(null)
                }
                className="
                  p-2
                  rounded-full
                  bg-neutral-100
                  dark:bg-neutral-900
                "
              >
                ✕
              </button>
            </div>

            <div className="flex-1 min-h-[65vh] flex items-center justify-center">
  <img
    src={selectedDrawing.src}
    alt={selectedDrawing.date}
    className="max-w-full max-h-[65vh] object-contain"
  />
</div>
          </div>
        </div>
      )}
    </>
  );
}