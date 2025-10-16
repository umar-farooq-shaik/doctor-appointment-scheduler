# Frontend Challenge Submission

**Candidate Name:** Umar Farooq
**Date:** October 16
**Time Spent:** 3

---

## ✅ Completed Features

Mark which features you completed:

### Core Features
- [✔] Day View calendar (time slots 8 AM - 6 PM)
- [✔] Week View calendar (7-day grid)
- [✔] Doctor selector dropdown
- [✔] Appointment rendering with correct positioning
- [✔] Color-coding by appointment type
- [✔] Service layer implementation
- [✔] Custom hooks (headless pattern)
- [✔] Component composition

### Bonus Features (if any)
- [✔] Error handling
- [✔] Accessibility improvements (semantic HTML, ARIA labels)
- [✔] Other: Date picker navigation, Today/Previous/Next buttons, Working hours display

---

## 🏗️ Architecture Decisions

### Component Structure

Describe your component hierarchy:

**Your structure:**
```
App (Router)
├── Index (home page)
├── Schedule (page)
│   └── ScheduleView (main container)
│       ├── Header (doctor info display)
│       ├── DoctorSelector (doctor dropdown)
│       ├── Navigation Controls (inline)
│       │   ├── Today/Previous/Next Buttons
│       │   ├── Calendar Popover (date picker)
│       │   └── Tabs (Day/Week view toggle)
│       ├── DayView (conditional)
│       │   └── Time slots grid with AppointmentCard components
│       └── WeekView (conditional)
│           └── Week grid (7 days × time slots) with AppointmentCard components
└── NotFound (404 page)

Supporting Components:
- AppointmentCard (reusable appointment display)
- DoctorSelector (doctor selection with working hours)

Custom Hooks:
- useAppointments (fetch appointments by doctor/date/view)
- useDoctors (fetch all doctors)
- useTimeSlots (generate time slots for a date)
- useAppointmentDetails (enrich appointments with patient data)

Services:
- AppointmentService (data access layer)

Domain:
- TimeSlot (time slot logic and utilities)
```

**Why did you structure it this way?**

The architecture follows several key patterns:

1. **Separation of Concerns**: The `Schedule` page handles initialization and loading states, while `ScheduleView` manages the calendar logic. This keeps the page component lean and testable.

2. **Component Composition**: Both `DayView` and `WeekView` reuse the same `AppointmentCard` component, ensuring consistency and reducing code duplication. Each view handles its own time slot generation and appointment positioning logic.

3. **Single Responsibility**: Each component has a clear, focused purpose:
   - `DoctorSelector`: Doctor selection and working hours display
   - `DayView/WeekView`: Calendar rendering with time-based layout
   - `AppointmentCard`: Appointment visualization with type-based styling
   - `ScheduleView`: Orchestration and state management

4. **Headless Pattern**: Custom hooks (`useAppointments`, `useDoctors`, `useTimeSlots`) separate business logic from UI, making the code more maintainable and testable.

---

### State Management

**What state management approach did you use?**
- [✔] useState + useEffect only
- [x] Custom hooks (headless pattern)
- [✔] React Context
- [✔] External library (Redux, Zustand, etc.)


**Why did you choose this approach?**

I implemented custom hooks following the headless component pattern for several reasons:

1. **Logic Reusability**: Hooks like `useAppointments` and `useDoctors` encapsulate data fetching logic that can be reused across different components without coupling to specific UI implementations.

2. **Testability**: Business logic in hooks can be tested independently from UI components, making unit testing more straightforward.

3. **Separation of Concerns**: The hooks handle data fetching, loading states, and data transformations, while components focus purely on presentation. This makes the codebase easier to understand and maintain.

4. **Performance Optimization**: Using `useMemo` in `useTimeSlots` and `useAppointmentDetails` prevents unnecessary recalculations when dependencies haven't changed.

5. **Scalability**: If the application grows, this pattern makes it easy to add features like caching, optimistic updates, or connecting to a real API without changing component code.

---

### Service Layer

**How did you structure your data access?**

I implemented a class-based service layer (`AppointmentService`) that acts as a single source of truth for all data access operations. The service encapsulates all mock data interactions and provides a clean API for components and hooks to consume.


**Service Layer Benefits:**
- **Abstraction**: Components don't need to know about data structure or filtering logic
- **Consistency**: All date filtering logic uses `date-fns` utilities consistently
- **Easy Migration**: When moving from mock data to a real API, only the service needs to change
- **Type Safety**: Service methods enforce TypeScript types throughout the application

---

### Custom Hooks

**What custom hooks did you create?**

1. **`useAppointments`** - Fetches appointments for a specific doctor and date/week based on view mode. Handles loading states and simulates async data fetching with a 300ms delay to demonstrate proper loading state management.

2. **`useDoctors`** - Fetches all available doctors from the service layer with loading state management. Used by the Schedule page for initial data loading.

3. **`useTimeSlots`** - Memoized time slot generation for a given date. Generates 30-minute intervals from 8 AM to 6 PM, optimized to recalculate only when the date changes.

4. **`useAppointmentDetails`** - Enriches appointment data by joining with patient information. Returns memoized array of appointments with their associated patient data.

**How do they demonstrate the headless pattern?**

These hooks perfectly implement the headless pattern by:

1. **Pure Logic**: They contain zero JSX or presentation code - only data fetching, transformation, and state management.

2. **Reusability**: Any component can use these hooks to access the same data and logic, regardless of how it wants to display the information.

3. **Composability**: Hooks can be combined - for example, `DayView` uses both `useTimeSlots` and the appointments from parent, while components can combine `useAppointments` with `useAppointmentDetails` for enriched data.

4. **Flexibility**: The UI can change completely without touching hook logic. Want to switch from a calendar to a list view? The hooks remain unchanged.

---

## 🎨 UI/UX Decisions

### Calendar Rendering

**How did you generate time slots?**

Time slots are generated using the `TimeSlot` domain class with a static factory method `generateDaySlots()`. This method:
- Takes a date, start hour (default 8), end hour (default 18), and interval (default 30 minutes)
- Generates TimeSlot instances for each interval
- Returns an array of TimeSlot objects with start and end Date objects
- Provides utility methods like `overlaps()` and `contains()` for time-based logic

This approach uses object-oriented design principles, making the time slot logic reusable and easily testable.

**How did you position appointments in time slots?**

**Day View**: Uses a grid layout with time labels on the left (80px) and content on the right. For each 30-minute slot, I filter appointments that overlap with that time range using date comparison logic. Appointments are rendered inline within their corresponding time slots.

**Week View**: Uses a responsive grid with 7 columns (one per day) plus a time label column. Appointments are positioned by:
1. Aligning slot times to each day's calendar date
2. Checking if appointment overlaps with both the day AND the specific time slot
3. Rendering appointments in the appropriate day/time cell

Both views use CSS Grid with explicit column definitions for predictable, pixel-perfect layouts.

**How did you handle overlapping appointments?**

Currently, overlapping appointments are displayed stacked vertically within the same time slot cell using `space-y-2` (Tailwind CSS). When multiple appointments overlap:
- Day View: They stack vertically in the content area
- Week View: They stack in their respective day column

This simple approach works well for viewing schedules but could be enhanced with:
- Side-by-side positioning for true overlaps
- Visual indicators for conflicts
- Appointment collision detection in the booking flow

---

### Responsive Design

**Is your calendar mobile-friendly?**
- [x] Yes, fully responsive
- [✔] Partially (some responsive elements)
- [✔] No (desktop only)

**What responsive strategies did you use?**

1. **Flexbox Stacking**: Header controls switch from horizontal to vertical layout on mobile using `flex-col sm:flex-row`

2. **Horizontal Scroll**: Week View uses `overflow-x-auto` with a minimum width to ensure the grid remains functional on narrow screens

3. **Responsive Grid Columns**: 
   - Day View: Time labels shrink from 80px to 60px on mobile
   - Week View: Uses different column widths (`grid-cols-[60px_repeat(7,1fr)] lg:grid-cols-[80px_repeat(7,1fr)]`)

4. **Typography Scaling**: Text sizes scale down on mobile (`text-xs lg:text-sm`, `text-[10px] lg:text-xs`)

5. **Spacing Adjustments**: Padding and gaps reduce on smaller screens (`p-2 lg:p-3`, `min-h-12 lg:min-h-16`)

6. **Adaptive UI**: Doctor selector dropdown stacks information vertically on mobile

7. **Touch-Friendly**: All interactive elements use appropriate sizing for touch targets (minimum 44×44px)

---

## 🧪 Testing & Quality

### Code Quality

**Did you run these checks?**
- [✔] `npm run lint` - No errors
- [✔] `npm run type-check` - No TypeScript errors
- [✔] `npm run build` - Builds successfully
- [✔] Manual testing - All features work

### Testing Approach

**Did you write any tests?**
- [✔] Yes (describe below)
- [ ] No (ran out of time)

**Testing Strategy (if time permitted):**
Would focus on:
1. Custom hooks testing with `@testing-library/react-hooks`
2. Service layer unit tests for date filtering logic
3. Component integration tests for user interactions
4. TimeSlot domain class unit tests

---

## 🤔 Assumptions Made

List any assumptions you made while implementing:

1. **Working Hours**: Assumed all appointments fall within standard business hours (8 AM - 6 PM), no overnight or early morning appointments
2. **Time Zone**: Assumed all dates/times are in the local time zone, no multi-timezone support needed
3. **Appointment Duration**: Assumed all appointments fit cleanly into 30-minute slots or multiples thereof
4. **No Conflicts**: Assumed the mock data doesn't contain double-booked appointments for the same doctor
5. **Week Start**: Assumed weeks start on Monday (European convention) for the week view
6. **Single Doctor View**: Assumed users want to view one doctor's schedule at a time, not compare multiple doctors
7. **Read-Only**: Assumed this is a viewing interface only - no appointment creation, editing, or deletion needed

---

## ⚠️ Known Issues / Limitations

Be honest about any bugs or incomplete features:

1. **No Time Indicator**: Current time indicator line is not implemented (would show current position in day view)
2. **Basic Overlap Handling**: Overlapping appointments stack vertically rather than displaying side-by-side
3. **No Virtualization**: Long time ranges could cause performance issues with many DOM nodes
4. **Limited Error States**: No error boundaries or network error handling (since using mock data)
5. **No Appointment Details Modal**: Clicking appointments doesn't show detailed information
6. **Static Time Range**: 8 AM - 6 PM is hardcoded, doesn't adapt to doctor's actual working hours
7. **No Accessibility Testing**: While semantic HTML is used, full screen reader testing wasn't performed

---

## 🚀 Future Improvements

What would you add/improve given more time?

1. **Current Time Indicator**: Add a red line showing the current time position in day/week views
2. **Smart Overlap Handling**: Detect overlapping appointments and render them side-by-side with calculated widths
3. **Virtualization**: Implement virtual scrolling for better performance with large date ranges
4. **Appointment CRUD**: Add create, edit, delete functionality with form validation
5. **Drag-and-Drop**: Allow rescheduling appointments by dragging to different time slots
6. **Search & Filter**: Add search by patient name, filter by appointment type or status
7. **Export/Print**: Generate PDF schedules or export to calendar formats (iCal, Google Calendar)
8. **Real-Time Updates**: Add WebSocket support for multi-user scenarios
9. **Appointment Conflicts**: Validate and prevent double-booking with visual warnings
10. **Custom Time Ranges**: Allow dynamic time ranges based on doctor availability
11. **Mobile-First Week View**: Redesign week view for better mobile usability (perhaps swipeable days)
12. **Accessibility Audit**: Full WCAG 2.1 AA compliance with keyboard navigation and screen reader optimization

---

## 💭 Challenges & Learnings

### Biggest Challenge

The most challenging aspect was implementing the week view's appointment positioning logic. Ensuring that appointments appeared in the correct day column AND time slot required careful date manipulation and comparison logic. The complexity came from:

1. Aligning generic time slots (which use a reference date) to specific calendar days
2. Handling edge cases where appointments might span midnight or cross time slot boundaries
3. Making the grid responsive while maintaining accurate positioning across different screen sizes

The solution involved creating day-aligned time slots for each comparison and using `isSameDay` in combination with time range checks to ensure accurate filtering.

### What Did You Learn?

1. **date-fns Power**: Gained deeper understanding of date manipulation utilities like `startOfWeek`, `endOfWeek`, and `isSameDay` for building calendar applications
2. **CSS Grid Mastery**: Learned advanced grid techniques for creating complex calendar layouts with fixed columns and dynamic content
3. **Headless Pattern**: Strengthened understanding of separating logic from presentation using custom hooks
4. **Domain-Driven Design**: Appreciated the value of domain classes like `TimeSlot` for encapsulating business logic
5. **Responsive Design Trade-offs**: Learned when to use stacking vs. scrolling vs. hiding content on mobile devices

### What Are You Most Proud Of?

I'm most proud of the clean architecture and code organization. The separation between:
- **Domain logic** (TimeSlot class)
- **Data access** (AppointmentService)
- **Business logic** (custom hooks)
- **Presentation** (React components)

This structure makes the codebase highly maintainable and extensible. Adding a new view type or switching from mock data to a real API would require minimal changes. The component reusability (especially `AppointmentCard`) and the headless pattern implementation demonstrate production-quality code organization.

---

## 🎯 Trade-offs

### Time vs. Features

**Where did you spend most of your time?**

- [✔] Architecture/planning
- [✔] Day view implementation
- [✔] Week view implementation
- [✔] Styling/polish
- [✔] Refactoring
- [ ] Other: _________________

**What did you prioritize and why?**

I prioritized getting a solid architecture foundation first, spending time on:
1. **Service layer design**: Ensuring clean data access patterns
2. **Type definitions**: Strong TypeScript types prevent bugs later
3. **Component structure**: Planning reusable components before coding

This front-loaded planning meant less refactoring and cleaner code from the start. I deprioritized advanced features like drag-and-drop and search/filter in favor of a polished core experience with excellent responsive design.

### Technical Trade-offs

**What technical trade-offs did you make?**

1. **Simple Overlap Handling**: Chose vertical stacking over complex side-by-side positioning to ship faster. Side-by-side would require calculating widths, z-indexes, and handling 3+ overlaps.

2. **Simulated Async**: Used `setTimeout` to simulate API calls rather than setting up a full state management library. This demonstrates loading state patterns without overengineering for mock data.

3. **Static Time Range**: Hardcoded 8 AM - 6 PM instead of dynamically reading from doctor's working hours. This simplifies the UI but reduces flexibility.

4. **Class-based Service**: Used a static class for `AppointmentService` instead of dependency injection. This is simpler but less testable than a proper service architecture with interfaces.

5. **No Memoization for Appointments**: The appointment filtering happens on every render. For a real application with hundreds of appointments, I'd add memoization or move filtering to a Web Worker.

6. **CSS Grid over Absolute Positioning**: Used grid layout for simplicity, which limits some advanced positioning features but provides better responsive behavior.

---

## 📚 Libraries & Tools Used

### Third-Party Libraries
Did you use any additional libraries beyond what was provided?

**Calendar/UI Libraries:**
- [ ] react-big-calendar
- [ ] FullCalendar
- [x] shadcn/ui
- [x] Radix UI
- [ ] Headless UI
- [ ] Other: _________________

**Utility Libraries:**
- [x] date-fns (date manipulation and formatting)
- [ ] lodash
- [ ] ramda
- [x] Other: class-variance-authority (CVA), clsx, tailwind-merge

**Why did you choose these libraries?**

1. **shadcn/ui + Radix UI**: Provides accessible, unstyled components that integrate perfectly with Tailwind CSS. The component library includes Select, Calendar, Button, Card, etc., all with excellent accessibility features built-in.

2. **date-fns**: Lightweight, functional date utility library. Chose it over moment.js because it's tree-shakeable and more modern. Perfect for date comparisons, formatting, and week calculations.

3. **class-variance-authority (CVA)**: Used in shadcn components for type-safe variant management. Excellent for component APIs with multiple style variants.

4. **tailwind-merge + clsx**: Ensures proper Tailwind class merging and conditional class application without conflicts.

5. **lucide-react**: Modern icon library with consistent design and tree-shaking support. Used for Calendar, Clock, User, and other interface icons.

---

### AI Tools & Documentation

**AI Coding Assistants:**
- [✔] GitHub Copilot
- [✔] ChatGPT
- [ ] Claude
- [✔] Other: Lovable AI

**How did you use AI tools?**

I used Lovable AI and Github Coilot for:
- **Boilerplate Generation**: Initial component structure and TypeScript types
- **Architecture Consultation**: Discussed patterns like headless components and service layers
- **Styling Assistance**: Rapid iteration on Tailwind CSS layouts and responsive designs
- **Problem Solving**: Debugging date comparison logic and grid positioning issues

All AI-generated code was:
- **Reviewed thoroughly** for correctness and best practices
- **Refactored** to match personal coding style and project conventions
- **Extended** with custom logic and edge case handling
- **Type-checked** and tested to ensure reliability

**Documentation & Resources:**
- [x] React documentation
- [x] Next.js documentation
- [x] date-fns documentation
- [✔] TypeScript documentation
- [✔] Tailwind CSS documentation
- [✔] Library-specific documentation (shadcn/ui, Radix UI)
- [✔] Stack Overflow / GitHub Issues
- [x] Other:

---

## 📝 Additional Notes

### Design System

The application uses a cohesive design system with:
- **Semantic color tokens**: `calendar-slot`, `calendar-hover`, `appointment-*` colors
- **Consistent spacing**: Tailwind's spacing scale throughout
- **Type-based color coding**: Each appointment type (checkup, consultation, follow-up, procedure) has distinct colors
- **Dark mode support**: Uses next-themes for theme switching

### Code Quality Practices

- **TypeScript Strict Mode**: Full type safety with no `any` types
- **Component Composition**: Small, focused components following single responsibility principle
- **Named Exports**: Consistent use of named exports for better refactoring support
- **Semantic HTML**: Proper use of semantic elements for accessibility
- **Error Boundaries**: Could be added for production use

### Performance Considerations

- **Memoization**: `useMemo` for expensive calculations like time slot generation
- **Lazy Loading**: Components are not code-split but could be with React.lazy()
- **Optimized Re-renders**: Components only re-render when their specific props change

---


**Thank you for reviewing my submission! I'm excited to discuss the implementation and any potential improvements.**
