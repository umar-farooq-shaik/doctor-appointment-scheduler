export class TimeSlot {
  constructor(public start: Date, public end: Date) {}

  overlaps(other: TimeSlot): boolean {
    return this.start < other.end && this.end > other.start;
  }

  contains(date: Date): boolean {
    return date >= this.start && date < this.end;
  }

  static generateDaySlots(date: Date, startHour = 8, endHour = 18, intervalMinutes = 30): TimeSlot[] {
    const slots: TimeSlot[] = [];
    
    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += intervalMinutes) {
        const start = new Date(date);
        start.setHours(hour, minute, 0, 0);
        
        const end = new Date(start);
        end.setMinutes(end.getMinutes() + intervalMinutes);
        
        slots.push(new TimeSlot(start, end));
      }
    }
    
    return slots;
  }
}
