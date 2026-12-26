import { fonts } from "../../theme/fonts";
import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { toLocalDateKey } from "../../../src/domain/streak";
import { reviewForecast } from "../../domain/memorySession";
import { usePalette, useThemedStyles } from "../../providers/ThemeProvider";
import type { Palette } from "../../theme/tokens";

const WEEKDAYS = ["D", "S", "T", "Q", "Q", "S", "S"];

/** Quantas revisões vencem em cada dia das próximas 4 semanas (o que está atrasado conta em hoje). */
export function ReviewForecast({ dueDates, title = "Próximas revisões" }: { dueDates: readonly string[]; title?: string }) {
  const styles = useThemedStyles(makeStyles);
  const palette = usePalette();
  const today = toLocalDateKey(new Date());
  const days = useMemo(() => reviewForecast(dueDates, today, 28), [dueDates, today]);
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const max = Math.max(1, ...days.map((day) => day.count));
  // O primeiro dia cai na coluna do dia da semana de hoje; as células antes dele ficam vazias.
  const offset = new Date().getDay();
  const cells: ({ date: string; count: number } | undefined)[] = [...Array<undefined>(offset).fill(undefined), ...days];
  while (cells.length % 7) cells.push(undefined);
  const rows = Array.from({ length: cells.length / 7 }, (_, row) => cells.slice(row * 7, row * 7 + 7));

  return (
    <View style={styles.card} accessible accessibilityLabel={`${title}: ${total} nas próximas 4 semanas`}>
      <View style={styles.head}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.total}>{total === 0 ? "nenhuma" : `${total} em 4 semanas`}</Text>
      </View>
      <View style={styles.week}>{WEEKDAYS.map((label, index) => <Text key={index} style={styles.weekday}>{label}</Text>)}</View>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.week}>
          {row.map((day, index) => {
            if (!day) return <View key={index} style={styles.cell} />;
            const isToday = day.date === today;
            const level = day.count === 0 ? 0 : Math.max(0.25, day.count / max);
            return (
              <View key={day.date} style={[styles.cell, styles.cellDay, day.count > 0 && { backgroundColor: palette.accent, opacity: 0.25 + level * 0.75 }, isToday && styles.today]}>
                <Text style={[styles.dayNumber, day.count > 0 && styles.dayNumberOn]}>{Number(day.date.slice(8))}</Text>
                {day.count > 0 ? <Text style={styles.count}>{day.count}</Text> : null}
              </View>
            );
          })}
        </View>
      ))}
      <Text style={styles.legend}>O número grande é quantos vencem naquele dia. Hoje tem o contorno.</Text>
    </View>
  );
}

const makeStyles = (p: Palette) => StyleSheet.create({
  card: { backgroundColor: p.card, borderRadius: 18, borderWidth: 1, borderColor: p.line, padding: 14, gap: 6 },
  head: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" },
  title: { color: p.text, fontSize: 16, fontWeight: "800", fontFamily: fonts.title },
  total: { color: p.textMuted, fontSize: 12, fontWeight: "600" },
  week: { flexDirection: "row", gap: 4 },
  weekday: { flex: 1, textAlign: "center", color: p.textMuted, fontSize: 12, fontWeight: "600" },
  cell: { flex: 1, aspectRatio: 1, borderRadius: 8 },
  cellDay: { alignItems: "center", justifyContent: "center", backgroundColor: p.groundDeep, borderWidth: 1, borderColor: "transparent" },
  today: { borderColor: p.accent, borderWidth: 2 },
  dayNumber: { color: p.textMuted, fontSize: 12, fontWeight: "600" },
  dayNumberOn: { color: p.ctaText },
  count: { color: p.ctaText, fontSize: 14, fontWeight: "700", lineHeight: 19 },
  legend: { color: p.textMuted, fontSize: 12, marginTop: 4 }
});
