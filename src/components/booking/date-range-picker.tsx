/**
 * Date Range Picker Component
 * Allows users to select check-in and check-out dates using a custom
 * in-app picker (no native module dependency).
 */

import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Spacing } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';

interface DateRangePickerProps {
  checkIn: Date;
  checkOut: Date;
  onCheckInChange: (date: Date) => void;
  onCheckOutChange: (date: Date) => void;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function daysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function firstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isInRange(date: Date, start: Date, end: Date): boolean {
  return date.getTime() > start.getTime() && date.getTime() < end.getTime();
}

interface CalendarMonthProps {
  year: number;
  month: number;
  checkIn: Date;
  checkOut: Date;
  selecting: 'checkIn' | 'checkOut';
  minDate: Date;
  onSelect: (date: Date) => void;
}

function CalendarMonth({ year, month, checkIn, checkOut, selecting, minDate, onSelect }: CalendarMonthProps) {
  const days = daysInMonth(year, month);
  const firstDay = firstDayOfMonth(year, month);
  const monthStart = new Date(year, month, 1);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const cells: (Date | null)[] = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push(null);
  }
  for (let d = 1; d <= days; d++) {
    cells.push(new Date(year, month, d));
  }

  return (
    <View style={styles.monthContainer}>
      <ThemedText type="default" style={styles.monthTitle}>
        {MONTH_NAMES[month]} {year}
      </ThemedText>
      <View style={styles.weekDaysRow}>
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <View key={i} style={styles.weekDayCell}>
            <ThemedText type="small" style={styles.weekDayText}>{d}</ThemedText>
          </View>
        ))}
      </View>
      <View style={styles.daysGrid}>
        {cells.map((cell, idx) => {
          if (!cell) {
            return <View key={`empty-${idx}`} style={styles.dayCell} />;
          }
          const isCheckIn = isSameDay(cell, checkIn);
          const isCheckOut = isSameDay(cell, checkOut);
          const inRange = isInRange(cell, checkIn, checkOut);
          const isMin = cell < minDate;
          const selectable = !isMin;

          return (
            <Pressable
              key={cell.toISOString()}
              disabled={!selectable}
              onPress={() => onSelect(cell)}
              style={({ pressed }) => [
                styles.dayCell,
                isCheckIn && styles.dayCellSelected,
                isCheckOut && styles.dayCellSelected,
                inRange && styles.dayCellInRange,
                (isCheckIn || isCheckOut) && selecting === 'checkIn' && !isCheckOut && styles.dayCellSelected,
                (isCheckIn || isCheckOut) && selecting === 'checkOut' && !isCheckIn && styles.dayCellSelected,
                pressed && selectable && styles.dayCellPressed,
              ]}>
              <ThemedText
                type="small"
                style={[
                  styles.dayText,
                  (isCheckIn || isCheckOut) && styles.dayTextSelected,
                  inRange && styles.dayTextInRange,
                  !selectable && styles.dayTextDisabled,
                ]}>
                {cell.getDate()}
              </ThemedText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export function DateRangePicker({
  checkIn,
  checkOut,
  onCheckInChange,
  onCheckOutChange,
}: DateRangePickerProps) {
  const [showModal, setShowModal] = useState(false);
  const [selecting, setSelecting] = useState<'checkIn' | 'checkOut'>('checkIn');
  const [tempCheckIn, setTempCheckIn] = useState(checkIn);
  const [tempCheckOut, setTempCheckOut] = useState(checkOut);

  const minimumDate = new Date();
  minimumDate.setHours(0, 0, 0, 0);

  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const openPicker = (type: 'checkIn' | 'checkOut') => {
    setSelecting(type);
    setTempCheckIn(checkIn);
    setTempCheckOut(checkOut);
    setViewYear(checkIn.getFullYear());
    setViewMonth(checkIn.getMonth());
    setShowModal(true);
  };

  const handleDaySelect = (date: Date) => {
    if (selecting === 'checkIn') {
      setTempCheckIn(date);
      // If new check-in is after check-out, reset check-out
      if (date >= tempCheckOut) {
        const newCheckOut = new Date(date);
        newCheckOut.setDate(newCheckOut.getDate() + 1);
        setTempCheckOut(newCheckOut);
      }
      setSelecting('checkOut');
    } else {
      if (date <= tempCheckIn) {
        // Don't allow check-out before or equal to check-in
        return;
      }
      setTempCheckOut(date);
      onCheckInChange(tempCheckIn);
      onCheckOutChange(date);
      setShowModal(false);
    }
  };

  const goToPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };

  const goToNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  const handleConfirm = () => {
    onCheckInChange(tempCheckIn);
    onCheckOutChange(tempCheckOut);
    setShowModal(false);
  };

  const handleCancel = () => {
    setShowModal(false);
  };

  const nights = Math.ceil(
    (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.row}>
        <View style={styles.dateBox}>
          <ThemedText type="small" style={styles.label}>
            CHECK-IN
          </ThemedText>
          <Pressable
            style={styles.dateButton}
            onPress={() => openPicker('checkIn')}>
            <ThemedText type="default">{formatDate(checkIn)}</ThemedText>
          </Pressable>
        </View>

        <View style={styles.divider} />

        <View style={styles.dateBox}>
          <ThemedText type="small" style={styles.label}>
            CHECK-OUT
          </ThemedText>
          <Pressable
            style={styles.dateButton}
            onPress={() => openPicker('checkOut')}>
            <ThemedText type="default">{formatDate(checkOut)}</ThemedText>
          </Pressable>
        </View>
      </View>

      <View style={styles.nightsContainer}>
        <ThemedText type="small" style={styles.nightsText}>
          {nights} {nights === 1 ? 'night' : 'nights'}
        </ThemedText>
      </View>

      <Modal
        visible={showModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={handleCancel}>
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Pressable onPress={handleCancel} hitSlop={10}>
              <ThemedText type="default" style={styles.modalCancel}>
                Cancel
              </ThemedText>
            </Pressable>
            <ThemedText type="default" style={styles.modalTitle}>
              {selecting === 'checkIn' ? 'Select Check-in' : 'Select Check-out'}
            </ThemedText>
            <Pressable onPress={handleConfirm} hitSlop={10}>
              <ThemedText type="default" style={styles.modalDone}>
                Done
              </ThemedText>
            </Pressable>
          </View>

          <ScrollView>
            <View style={styles.calendarHeader}>
              <ThemedText type="small" style={styles.selectingLabel}>
                {selecting === 'checkIn' ? 'Now selecting' : 'Now selecting'}
              </ThemedText>
              <ThemedText type="default" style={styles.selectionText}>
                {selecting === 'checkIn' ? formatDate(tempCheckIn) : formatDate(tempCheckOut)}
              </ThemedText>
              <View style={styles.dateSummaryRow}>
                <View style={styles.dateSummaryBox}>
                  <ThemedText type="small" style={styles.dateSummaryLabel}>
                    CHECK-IN
                  </ThemedText>
                  <ThemedText type="default" style={styles.dateSummaryValue}>
                    {formatDate(tempCheckIn)}
                  </ThemedText>
                </View>
                <View style={styles.dateSummaryBox}>
                  <ThemedText type="small" style={styles.dateSummaryLabel}>
                    CHECK-OUT
                  </ThemedText>
                  <ThemedText type="default" style={styles.dateSummaryValue}>
                    {formatDate(tempCheckOut)}
                  </ThemedText>
                </View>
              </View>
            </View>

            <View style={styles.calendarNav}>
              <Pressable onPress={goToPrevMonth} style={styles.navButton}>
                <ThemedText type="default" style={styles.navButtonText}>{'<'}</ThemedText>
              </Pressable>
              <Pressable onPress={goToNextMonth} style={styles.navButton}>
                <ThemedText type="default" style={styles.navButtonText}>{'>'}</ThemedText>
              </Pressable>
            </View>

            <CalendarMonth
              year={viewYear}
              month={viewMonth}
              checkIn={tempCheckIn}
              checkOut={tempCheckOut}
              selecting={selecting}
              minDate={selecting === 'checkIn' ? minimumDate : tempCheckIn}
              onSelect={handleDaySelect}
            />

            {(() => {
              const nextMonth = viewMonth === 11 ? 0 : viewMonth + 1;
              const nextYear = viewMonth === 11 ? viewYear + 1 : viewYear;
              return (
                <CalendarMonth
                  year={nextYear}
                  month={nextMonth}
                  checkIn={tempCheckIn}
                  checkOut={tempCheckOut}
                  selecting={selecting}
                  minDate={selecting === 'checkIn' ? minimumDate : tempCheckIn}
                  onSelect={handleDaySelect}
                />
              );
            })()}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  dateBox: {
    flex: 1,
  },
  label: {
    color: Colors.light.textSecondary,
    marginBottom: Spacing.half,
    letterSpacing: 0.5,
  },
  dateButton: {
    paddingVertical: Spacing.two,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.light.backgroundElement,
    marginHorizontal: Spacing.three,
  },
  nightsContainer: {
    alignItems: 'center',
    paddingBottom: Spacing.two,
  },
  nightsText: {
    color: Colors.light.textSecondary,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.backgroundElement,
  },
  modalCancel: {
    color: Colors.light.textSecondary,
  },
  modalTitle: {
    fontWeight: '600',
  },
  modalDone: {
    color: '#2563eb',
    fontWeight: '600',
  },
  calendarHeader: {
    padding: Spacing.four,
    alignItems: 'center',
  },
  selectingLabel: {
    color: Colors.light.textSecondary,
    marginBottom: Spacing.half,
  },
  selectionText: {
    fontWeight: '700',
    fontSize: 20,
    color: '#2563eb',
    marginBottom: Spacing.three,
  },
  dateSummaryRow: {
    flexDirection: 'row',
    gap: Spacing.three,
    alignSelf: 'stretch',
  },
  dateSummaryBox: {
    flex: 1,
    backgroundColor: Colors.light.backgroundElement,
    padding: Spacing.three,
    borderRadius: 8,
    alignItems: 'center',
  },
  dateSummaryLabel: {
    color: Colors.light.textSecondary,
    fontSize: 10,
    letterSpacing: 0.5,
    marginBottom: Spacing.half,
  },
  dateSummaryValue: {
    fontWeight: '600',
  },
  calendarNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
  navButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.light.backgroundElement,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navButtonText: {
    fontWeight: '700',
  },
  monthContainer: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
  monthTitle: {
    fontWeight: '600',
    marginBottom: Spacing.two,
    textAlign: 'center',
  },
  weekDaysRow: {
    flexDirection: 'row',
    marginBottom: Spacing.one,
  },
  weekDayCell: {
    flex: 1,
    alignItems: 'center',
  },
  weekDayText: {
    color: Colors.light.textSecondary,
    fontWeight: '600',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.half,
  },
  dayCellPressed: {
    opacity: 0.6,
  },
  dayCellSelected: {
    backgroundColor: '#2563eb',
    borderRadius: 20,
  },
  dayCellInRange: {
    backgroundColor: '#dbeafe',
  },
  dayText: {
    color: Colors.light.text,
  },
  dayTextSelected: {
    color: '#ffffff',
    fontWeight: '700',
  },
  dayTextInRange: {
    color: '#2563eb',
    fontWeight: '600',
  },
  dayTextDisabled: {
    color: Colors.light.textSecondary,
    opacity: 0.4,
  },
});
