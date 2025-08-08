# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a functional Pomodoro Timer application built with React 19 and Vite. Features include:
- **Customizable durations**: Work/break/long break times configurable in minutes
- **Long break cycles**: Automatic long breaks after configurable session count (default: 15min after 4 sessions)
- **Auto-start functionality**: Optional automatic start for work and break periods
- **Dark mode**: Full dark/light theme support with toggle button
- **Modern UI**: Circular SVG progress visualization with smooth animations
- **Responsive design**: Mobile-optimized layout

## Development Commands

### Essential Commands
- `npm run dev` - Start development server with HMR at http://localhost:5173
- `npm run build` - Build for production (outputs to dist/)
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

### Package Management
- `npm install` - Install dependencies
- `npm install <package>` - Add new dependency
- `npm install <package> --save-dev` - Add development dependency

## Architecture & Structure

### Core Components
- `src/App.jsx` - Main Pomodoro Timer component containing all timer logic, state management, and UI
- `src/App.css` - Complete styling including dark mode themes and responsive design
- `src/main.jsx` - React application entry point with StrictMode
- `index.html` - Main HTML template (title: "Pomodoro Timer")

### State Management Architecture
The app uses React hooks for comprehensive state management:

#### Timer State
- `timeLeft` - Current countdown time in seconds
- `isActive` - Timer running/paused state
- `isWorkTime` - Current phase (work vs break)
- `isLongBreak` - Long break mode indicator
- `sessionCount` - Completed work sessions counter

#### Configuration State
- `workDuration`, `breakDuration`, `longBreakDuration` - Phase durations in minutes
- `sessionsUntilLongBreak` - Sessions before triggering long break
- `autoStartWork`, `autoStartBreak` - Auto-start toggles
- `isDarkMode` - Theme state

### Timer Logic Flow
1. **Phase Transitions**: Automatic switching between work → break → work cycles
2. **Long Break Logic**: Triggers after specified session count (modulo calculation)
3. **Auto-Start Logic**: Conditional automatic timer start based on user preferences
4. **Session Counting**: Increments only after work periods (not after long breaks)

### UI Architecture
- **Settings Grid**: 2-column responsive layout for duration inputs
- **Auto-Start Controls**: Horizontal toggle layout with visual grouping
- **Dark Mode Toggle**: Fixed position button (top-right) with emoji icons
- **Progress Ring**: SVG-based circular progress with theme-aware colors
- **Responsive Breakpoints**: Mobile optimization at 480px

### Key Implementation Details
- Timer updates every 10ms (testing speed - should be 1000ms for production)
- Progress calculation dynamically adjusts for current phase duration
- Color coding: red (work), green (break), purple (long break)
- CSS transitions provide smooth theme switching
- Input validation prevents invalid duration values

### Code Style & Configuration
- Uses ESLint with React hooks and React refresh plugins
- Custom rule: unused variables starting with capital letters or underscores are ignored
- ES2020+ JavaScript with JSX
- React 19 with latest features and StrictMode

### Development Notes
- **Testing Configuration**: Timer interval set to 10ms and CSS transitions to 0.01s for faster testing
- **Production Ready**: Change timer interval to 1000ms and CSS transitions to 1s for production use
- **Theme System**: Dark mode implemented with CSS classes and React state
- **Mobile First**: Responsive design prioritizes mobile experience