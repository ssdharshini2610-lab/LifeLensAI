
import { createContext, useContext, useEffect, useState } from 'react'

const translations = {
  en: {
    appName: 'LifeLens AI', dashboard: 'Dashboard', planner: 'Daily Planner',
    calendar: 'Calendar', focus: 'Focus Timer', habits: 'Smart Habits',
    assistant: 'AI Assistant', studyPlanner: 'AI Study Planner',
    insights: 'Personal Insights', streaks: 'Streaks', achievements: 'Achievements',
    notifications: 'Notifications', productivity: 'Productivity Score',
    weeklyReport: 'Weekly Report', monthlyReport: 'Monthly Report',
    exportReport: 'Export Report', overview: 'OVERVIEW',
    dailyManagement: 'DAILY MANAGEMENT', aiIntelligence: 'AI INTELLIGENCE',
    performance: 'PERFORMANCE', reports: 'REPORTS',
    language: 'Language', english: 'English', tamil: 'தமிழ்'
  },
  ta: {
    appName: 'லைஃப்லென்ஸ் AI', dashboard: 'முகப்பு', planner: 'தினசரி திட்டமிடல்',
    calendar: 'நாட்காட்டி', focus: 'கவன நேரம்', habits: 'நல்ல பழக்கங்கள்',
    assistant: 'AI உதவியாளர்', studyPlanner: 'AI படிப்பு திட்டமிடல்',
    insights: 'தனிப்பட்ட முன்னேற்றம்', streaks: 'தொடர் சாதனைகள்',
    achievements: 'சாதனைகள்', notifications: 'அறிவிப்புகள்',
    productivity: 'செயல்திறன் மதிப்பெண்', weeklyReport: 'வாராந்திர அறிக்கை',
    monthlyReport: 'மாதாந்திர அறிக்கை', exportReport: 'அறிக்கையைப் பதிவிறக்கு',
    overview: 'கண்ணோட்டம்', dailyManagement: 'தினசரி மேலாண்மை',
    aiIntelligence: 'AI நுண்ணறிவு', performance: 'செயல்திறன்',
    reports: 'அறிக்கைகள்', language: 'மொழி', english: 'English', tamil: 'தமிழ்'
  }
}

const uiTamil = {
  'Home':'முகப்பு','Today':'இன்று','Tasks':'பணிகள்','Task':'பணி','Completed':'முடிந்தது',
  'Pending':'நிலுவையில்','Progress':'முன்னேற்றம்','Add Task':'பணியைச் சேர்','Add Habit':'பழக்கத்தைச் சேர்',
  'Generate':'உருவாக்கு','Start':'தொடங்கு','Pause':'இடைநிறுத்து','Reset':'மீட்டமை',
  'Save':'சேமி','Cancel':'ரத்து செய்','Delete':'நீக்கு','Edit':'திருத்து',
  'Daily Planner':'தினசரி திட்டமிடல்','Calendar':'நாட்காட்டி','Focus Timer':'கவன நேரம்',
  'Smart Habits':'நல்ல பழக்கங்கள்','AI Assistant':'AI உதவியாளர்','AI Study Planner':'AI படிப்பு திட்டமிடல்',
  'Personal Insights':'தனிப்பட்ட முன்னேற்றம்','Streaks':'தொடர் சாதனைகள்','Achievements':'சாதனைகள்',
  'Notifications':'அறிவிப்புகள்','Productivity Score':'செயல்திறன் மதிப்பெண்',
  'Weekly Report':'வாராந்திர அறிக்கை','Monthly Report':'மாதாந்திர அறிக்கை','Export Report':'அறிக்கையைப் பதிவிறக்கு',
  'Welcome to LifeLens AI':'LifeLens AI-க்கு வரவேற்கிறோம்',
  'Build Your Best Self':'உங்களின் சிறந்த நிலையை உருவாக்குங்கள்',
  'Good habits create a better future. Start with one today!':'நல்ல பழக்கங்கள் சிறந்த எதிர்காலத்தை உருவாக்கும். இன்றே ஒன்றைத் தொடங்குங்கள்!',
  'Total Habits':'மொத்த பழக்கங்கள்','Daily Progress':'தினசரி முன்னேற்றம்',
  'Your Growth Journey':'உங்கள் வளர்ச்சிப் பயணம்',
  'Add your first habit and begin your journey!':'முதல் பழக்கத்தைச் சேர்த்து உங்கள் பயணத்தைத் தொடங்குங்கள்!',
  'Wonderful! You completed all your habits today! 🎉':'அருமை! இன்று உங்கள் அனைத்து பழக்கங்களையும் முடித்துவிட்டீர்கள்! 🎉',
  'Keep growing. Every small action matters!':'தொடர்ந்து முன்னேறுங்கள். ஒவ்வொரு சிறிய செயலும் முக்கியம்!',
  'Example: Read for 20 minutes...':'உதாரணம்: 20 நிமிடங்கள் படிக்கவும்...',
  'My Daily Habits':'எனது தினசரி பழக்கங்கள்','Your growth journey begins here!':'உங்கள் வளர்ச்சிப் பயணம் இங்கே தொடங்குகிறது!',
  'Add a positive habit to get started.':'தொடங்க ஒரு நல்ல பழக்கத்தைச் சேர்க்கவும்.',
  'Completed ✨':'முடிந்தது ✨','In progress':'செயலில் உள்ளது',
  'STAY ON TRACK ✨':'திட்டமிட்டபடி தொடருங்கள் ✨','Smart Notifications':'சிறந்த அறிவிப்புகள்',
  'Helpful reminders to keep your day productive.':'உங்கள் நாளைச் செயல்திறனுடன் வைத்திருக்க உதவும் நினைவூட்டல்கள்.',
  'Notification Center':'அறிவிப்பு மையம்','Hide':'மறை','Show':'காட்டு',
  "You're all caught up!":'அனைத்தும் புதுப்பிக்கப்பட்டுள்ளன!',
  'No reminders to show right now.':'இப்போது காட்ட நினைவூட்டல்கள் இல்லை.',
  'MEASURE YOUR GROWTH ✨':'உங்கள் வளர்ச்சியை அளவிடுங்கள் ✨',
  'Daily Productivity Score':'தினசரி செயல்திறன் மதிப்பெண்',
  'Understand your daily progress with a simple productivity score.':'எளிய செயல்திறன் மதிப்பெண் மூலம் உங்கள் தினசரி முன்னேற்றத்தை அறியுங்கள்.',
  'Productivity':'செயல்திறன்','Excellent':'சிறப்பு','Growing':'வளர்ச்சி','Beginner':'தொடக்கநிலை',
  'Task Completion':'பணி நிறைவு','Habit Completion':'பழக்க நிறைவு',
  'YOUR WEEKLY JOURNEY ✨':'உங்கள் வாரப் பயணம் ✨','Weekly Productivity Report':'வாராந்திர செயல்திறன் அறிக்கை',
  'Review your progress and plan a better week.':'உங்கள் முன்னேற்றத்தைப் பார்வையிட்டு சிறந்த வாரத்தைத் திட்டமிடுங்கள்.',
  'Tasks Completed This Week':'இந்த வாரம் முடிக்கப்பட்ட பணிகள்',
  'Habits Currently Completed':'தற்போது முடிக்கப்பட்ட பழக்கங்கள்','Best Recorded Day':'சிறந்த பதிவு செய்யப்பட்ட நாள்',
  'Daily Task Activity':'தினசரி பணி செயல்பாடு','AI Weekly Coach':'AI வாராந்திர வழிகாட்டி',
  'Get personalized suggestions based on your productivity data.':'உங்கள் செயல்திறன் தரவின் அடிப்படையில் தனிப்பட்ட பரிந்துரைகளைப் பெறுங்கள்.',
  'Generating Report...':'அறிக்கை உருவாக்கப்படுகிறது...','✨ Generate AI Weekly Report':'✨ AI வாராந்திர அறிக்கையை உருவாக்கு',
  '📋 Weekly Assessment':'📋 வாராந்திர மதிப்பீடு','💡 Improvement Suggestions':'💡 மேம்பாட்டு பரிந்துரைகள்',
  '🌟 Productivity Tip':'🌟 செயல்திறன் குறிப்பு',
  'TRACK YOUR GROWTH ✨':'உங்கள் வளர்ச்சியைப் பின்தொடருங்கள் ✨',
  'Monthly Productivity Analytics':'மாதாந்திர செயல்திறன் பகுப்பாய்வு',
  'Tasks Completed This Month':'இந்த மாதம் முடிக்கப்பட்ட பணிகள்','Active Days':'செயல்பட்ட நாட்கள்',
  'Most Productive Date':'அதிக செயல்திறன் கொண்ட நாள்','Overall Task Progress':'மொத்த பணி முன்னேற்றம்',
  'Daily Task Completion':'தினசரி பணி நிறைவு','Monthly Motivation':'மாதாந்திர ஊக்கம்',
  'Export Your Productivity Report':'உங்கள் செயல்திறன் அறிக்கையை ஏற்றுமதி செய்யுங்கள்',
  'Download your personal productivity summary as a PDF and keep track of your progress.':'உங்கள் தனிப்பட்ட செயல்திறன் சுருக்கத்தை PDF ஆகப் பதிவிறக்கி முன்னேற்றத்தைப் பின்தொடருங்கள்.',
  '⬇ Download PDF Report':'⬇ PDF அறிக்கையைப் பதிவிறக்கு',
  'CELEBRATE YOUR PROGRESS ✨':'உங்கள் முன்னேற்றத்தைக் கொண்டாடுங்கள் ✨',
  'Achievements & Badges':'சாதனைகள் மற்றும் பதக்கங்கள்',
  'Every small achievement brings you closer to your goals.':'ஒவ்வொரு சிறிய சாதனையும் உங்கள் இலக்குகளுக்கு உங்களை நெருக்கமாக்கும்.',
  'Achievements Unlocked':'திறக்கப்பட்ட சாதனைகள்','Getting Started':'தொடக்கம்','Task Master':'பணி வல்லுநர்',
  'Complete your first task.':'உங்கள் முதல் பணியை முடிக்கவும்.','Complete 5 tasks.':'5 பணிகளை முடிக்கவும்.',
  '🎉 Unlocked!':'🎉 திறக்கப்பட்டது!',
  'BUILD YOUR CONSISTENCY ✨':'தொடர்ச்சியை உருவாக்குங்கள் ✨','Daily Streak Tracker':'தினசரி தொடர்ச்சி கண்காணிப்பு',
  'Small steps every day create amazing results.':'ஒவ்வொரு நாளும் சிறிய படிகள் சிறந்த முடிவுகளைத் தரும்.',
  'Current Streak':'தற்போதைய தொடர்','Longest Streak':'நீண்ட தொடர்','Total Active Days':'மொத்த செயல்பாட்டு நாட்கள்',
  '📅 Your Last 7 Days':'📅 கடந்த 7 நாட்கள்','Today':'இன்று','You checked in today!':'இன்று பதிவு செய்துவிட்டீர்கள்!',
  'Have you completed your daily goals?':'உங்கள் தினசரி இலக்குகளை முடித்துவிட்டீர்களா?',
  'Amazing! Keep your consistency going.':'அருமை! உங்கள் தொடர்ச்சியைத் தக்கவைத்துக் கொள்ளுங்கள்.',
  'Mark your daily progress and build your streak.':'தினசரி முன்னேற்றத்தைப் பதிவு செய்து தொடர்ச்சியை உருவாக்குங்கள்.',
  '✓ Completed Today':'✓ இன்று முடிந்தது','🔥 Complete Daily Check-in':'🔥 தினசரி பதிவை முடிக்கவும்',
  'AI Personalized Recommendations':'AI தனிப்பட்ட பரிந்துரைகள்',
  'Smart suggestions based on your productivity.':'உங்கள் செயல்திறனை அடிப்படையாகக் கொண்ட சிறந்த பரிந்துரைகள்.',
  '✨ Analyzing your progress...':'✨ உங்கள் முன்னேற்றம் பகுப்பாய்வு செய்யப்படுகிறது...',
  '✨ Generate My Recommendations':'✨ எனது பரிந்துரைகளை உருவாக்கு',
  '📊 Your Productivity Assessment':'📊 உங்கள் செயல்திறன் மதிப்பீடு','💡 Personalized Suggestions':'💡 தனிப்பட்ட பரிந்துரைகள்',
  'AI Predictive Insights':'AI முன்கணிப்பு நுண்ணறிவு',
  "Discover workload patterns and prepare for what's ahead.":'பணிச்சுமை முறைகளைக் கண்டறிந்து அடுத்தவற்றிற்குத் தயாராகுங்கள்.',
  'Completed Tasks':'முடிக்கப்பட்ட பணிகள்','Pending Tasks':'நிலுவைப் பணிகள்','Completed Habits':'முடிக்கப்பட்ட பழக்கங்கள்',
  '🔍 Analyzing patterns...':'🔍 முறைகள் பகுப்பாய்வு செய்யப்படுகின்றன...',
  '🔮 Predict My Productivity':'🔮 எனது செயல்திறனைக் கணிக்கவும்',
  '📊 Workload Assessment':'📊 பணிச்சுமை மதிப்பீடு','🔍 Predictions & Recommendations':'🔍 கணிப்புகள் மற்றும் பரிந்துரைகள்',
  'LifeLens AI Voice Assistant':'LifeLens AI குரல் உதவியாளர்',
  'Manage your tasks using your voice or text.':'குரல் அல்லது உரை மூலம் உங்கள் பணிகளை நிர்வகிக்கவும்.',
  '🎙️ Voice Task Management':'🎙️ குரல் மூலம் பணி மேலாண்மை',
  'Try speaking one of these commands:':'இந்த கட்டளைகளில் ஒன்றைப் பேசிப் பாருங்கள்:',
  'Add task: Complete DBMS assignment':'பணியைச் சேர்: DBMS பணியை முடிக்கவும்',
  'Show my pending tasks':'எனது நிலுவைப் பணிகளைக் காட்டு',
  'Complete task DBMS assignment':'DBMS பணியை முடிக்கவும்',
  'How many tasks are completed?':'எத்தனை பணிகள் முடிக்கப்பட்டுள்ளன?',
  '🎤 Start Listening':'🎤 கேட்கத் தொடங்கு','⏹️ Stop Listening':'⏹️ கேட்பதை நிறுத்து',
  '🔴 Microphone is active. Speak your command.':'🔴 மைக்ரோஃபோன் செயல்பாட்டில் உள்ளது. உங்கள் கட்டளையைப் பேசுங்கள்.',
  'Or type your command:':'அல்லது உங்கள் கட்டளையைத் தட்டச்சு செய்யுங்கள்:',
  'Example: Add task: Study Python':'உதாரணம்: பணியைச் சேர்: Python படிக்கவும்',
  '✨ Thinking...':'✨ யோசிக்கிறது...','Send to LifeLens AI':'LifeLens AI-க்கு அனுப்பு',
  '✨ Assistant Response':'✨ உதவியாளர் பதில்','🔊 Read Response':'🔊 பதிலைப் படி','🔇 Stop Speaking':'🔇 பேசுவதை நிறுத்து',
  '📚 AI Study Planner':'📚 AI படிப்பு திட்டமிடல்','Create a personalized study timetable with LifeLens AI.':'LifeLens AI மூலம் தனிப்பட்ட படிப்பு அட்டவணையை உருவாக்குங்கள்.',
  'Enter your subjects':'உங்கள் பாடங்களை உள்ளிடுங்கள்','Available study hours per day':'ஒரு நாளில் கிடைக்கும் படிப்பு நேரம்',
  'Exam date (optional)':'தேர்வு தேதி (விருப்பத்தேர்வு)','🚀 Generate Study Plan':'🚀 படிப்பு திட்டத்தை உருவாக்கு',
  '✨ Creating Your Plan...':'✨ உங்கள் திட்டம் உருவாக்கப்படுகிறது...',
  '✨ Your Personalized Study Plan':'✨ உங்கள் தனிப்பட்ட படிப்பு திட்டம்','🗓️ Daily Timetable':'🗓️ தினசரி அட்டவணை',
  'Personalized AI Workload Report':'தனிப்பட்ட AI பணிச்சுமை அறிக்கை',
  'Let AI analyze your pending activities and available time.':'உங்கள் நிலுவைச் செயல்பாடுகள் மற்றும் கிடைக்கும் நேரத்தை AI பகுப்பாய்வு செய்யட்டும்.',
  '⏰ How many hours are available today?':'⏰ இன்று எத்தனை மணி நேரம் கிடைக்கிறது?',
  '🤖 Analyzing Your Workload...':'🤖 உங்கள் பணிச்சுமை பகுப்பாய்வு செய்யப்படுகிறது...',
  'STAY ON TRACK ✨':'திட்டமிட்டபடி தொடருங்கள் ✨',
  'SMALL STEPS, BIG CHANGES 🌱':'சிறிய படிகள், பெரிய மாற்றங்கள் 🌱',
  'Not set':'அமைக்கப்படவில்லை','Delete':'நீக்கு','Completed':'முடிந்தது',
  'Due Today':'இன்று கடைசி நாள்','Upcoming':'வரவிருக்கும்','Overdue':'காலக்கெடு கடந்தது',
  'No Deadline':'காலக்கெடு இல்லை','Generate My Schedule':'எனது அட்டவணையை உருவாக்கு',
  'Generating...':'உருவாக்கப்படுகிறது...','Predict Task Priorities':'பணி முன்னுரிமைகளைக் கணிக்கவும்',
  'Analyzing...':'பகுப்பாய்வு செய்யப்படுகிறது...','Your AI Schedule':'உங்கள் AI அட்டவணை',
  'Start Time':'தொடக்க நேரம்','Available Hours':'கிடைக்கும் மணிநேரங்கள்',
  'Your Tasks':'உங்கள் பணிகள்','No tasks yet':'இன்னும் பணிகள் இல்லை',
  'Add your first task':'உங்கள் முதல் பணியைச் சேர்க்கவும்','Enter a task':'பணியை உள்ளிடவும்',
  'Add':'சேர்','Mark Complete':'முடிந்ததாகக் குறிக்கவும்','Mark as Pending':'நிலுவையாகக் குறிக்கவும்',
  'Previous':'முந்தைய','Next':'அடுத்து','January':'ஜனவரி','February':'பிப்ரவரி','March':'மார்ச்',
  'April':'ஏப்ரல்','May':'மே','June':'ஜூன்','July':'ஜூலை','August':'ஆகஸ்ட்',
  'September':'செப்டம்பர்','October':'அக்டோபர்','November':'நவம்பர்','December':'டிசம்பர்',
  'Mon':'திங்','Tue':'செவ்','Wed':'புத','Thu':'வியா','Fri':'வெள்','Sat':'சனி','Sun':'ஞாயி',
  'Monday':'திங்கள்','Tuesday':'செவ்வாய்','Wednesday':'புதன்','Thursday':'வியாழன்','Friday':'வெள்ளி','Saturday':'சனி','Sunday':'ஞாயிறு',
  "FOCUS • GROW • ACHIEVE ✨": "கவனம் • வளர்ச்சி • சாதனை ✨",
  "Pomodoro Focus Timer": "பொமொடோ கவன நேரம்",
  "Work with concentration, take breaks and build a productive routine.": "கவனத்துடன் வேலை செய்யுங்கள், இடைவேளை எடுத்து செயல்திறன் மிக்க வழக்கத்தை உருவாக்குங்கள்.",
  "🎯 Focus": "🎯 கவனம்",
  "☕ Short Break": "☕ சிறிய இடைவேளை",
  "🌴 Long Break": "🌴 நீண்ட இடைவேளை",
  "FOCUS TIME": "கவன நேரம்",
  "SHORT BREAK": "சிறிய இடைவேளை",
  "LONG BREAK": "நீண்ட இடைவேளை",
  "▶ Start": "▶ தொடங்கு",
  "⏸ Pause": "⏸ இடைநிறுத்து",
  "↻ Reset": "↻ மீட்டமை",
  "Focus Sessions Completed": "முடிக்கப்பட்ட கவன அமர்வுகள்",
  "💡 Focus Tips": "💡 கவனக் குறிப்புகள்",
  "📵 Keep your phone away while studying.": "📵 படிக்கும்போது கைபேசியைத் தள்ளி வையுங்கள்.",
  "📚 Concentrate on one task at a time.": "📚 ஒரே நேரத்தில் ஒரு பணியில் கவனம் செலுத்துங்கள்.",
  "💧 Drink water during your breaks.": "💧 இடைவேளையில் தண்ணீர் குடியுங்கள்.",
  "🌱 Stay consistent instead of rushing.": "🌱 அவசரப்படாமல் தொடர்ச்சியாகச் செயல்படுங்கள்.",
  "PLAN AHEAD": "முன்கூட்டியே திட்டமிடுங்கள்",
  "My Calendar": "எனது நாட்காட்டி",
  "View your tasks and manage upcoming deadlines.": "உங்கள் பணிகளைப் பார்த்து வரவிருக்கும் காலக்கெடுக்களை நிர்வகிக்கவும்.",
  "Go to Today": "இன்றைய தேதிக்குச் செல்",
  "Pending tasks": "நிலுவைப் பணிகள்",
  "Completed tasks": "முடிக்கப்பட்ட பணிகள்",
  "No tasks scheduled for this date.": "இந்தத் தேதிக்கு பணிகள் எதுவும் திட்டமிடப்படவில்லை.",
  "PLAN YOUR DAY": "உங்கள் நாளைத் திட்டமிடுங்கள்",
  "Organize your tasks and stay on top of deadlines.": "உங்கள் பணிகளை ஒழுங்குபடுத்தி காலக்கெடுக்களைத் தவறவிடாமல் இருங்கள்.",
  "Total Tasks": "மொத்த பணிகள்",
  "Total Habits": "மொத்த பழக்கங்கள்",
  "Status": "நிலை",
  "Task Name": "பணி பெயர்",
  "Deadline": "காலக்கெடு",
  "Priority Status": "முன்னுரிமை நிலை",
  "Action": "செயல்",
  "⚠️ You have {overdueTasks.length} overdue task(s)!": "⚠️ காலக்கெடு கடந்த பணிகள் உள்ளன!",
  "✨ No overdue tasks or deadlines today. Keep going!": "✨ இன்று காலக்கெடு கடந்த பணிகள் இல்லை. தொடருங்கள்!",
  "➕ Add New Task": "➕ புதிய பணியைச் சேர்க்கவும்",
  "Enter your task...": "உங்கள் பணியை உள்ளிடுங்கள்...",
  "📋 My Tasks & Deadlines": "📋 எனது பணிகள் மற்றும் காலக்கெடுக்கள்",
  "No tasks yet. Add your first task!": "இன்னும் பணிகள் இல்லை. உங்கள் முதல் பணியைச் சேர்க்கவும்!",
  "🤖 AI Smart Daily Scheduler": "🤖 AI சிறந்த தினசரி அட்டவணை",
  "Generate My Schedule": "எனது அட்டவணையை உருவாக்கு",
  "Your AI Schedule": "உங்கள் AI அட்டவணை",
  "🎯 AI Task Priority Prediction": "🎯 AI பணி முன்னுரிமை கணிப்பு",
  "Predict Task Priorities": "பணி முன்னுரிமைகளைக் கணிக்கவும்",
  "AI Priority Analysis": "AI முன்னுரிமை பகுப்பாய்வு",
  "Recommendation:": "பரிந்துரை:",
  "Tip:": "குறிப்பு:",
  "YOUR PERSONAL PROGRESS ✨": "உங்கள் தனிப்பட்ட முன்னேற்றம் ✨",
  "Understand your productivity and discover ways to improve.": "உங்கள் செயல்திறனைப் புரிந்து மேம்படுத்தும் வழிகளைக் கண்டறியுங்கள்.",
  "Tasks Completed": "முடிக்கப்பட்ட பணிகள்",
  "Habits Completed": "முடிக்கப்பட்ட பழக்கங்கள்",
  "Pending Activities": "நிலுவைச் செயல்பாடுகள்",
  "Tasks + Habits": "பணிகள் + பழக்கங்கள்",
  "📊 Your Progress Overview": "📊 உங்கள் முன்னேற்றக் கண்ணோட்டம்",
  "💡 Personalized Recommendations": "💡 தனிப்பட்ட பரிந்துரைகள்",
  "PREDICTIVE INSIGHTS": "முன்கணிப்பு நுண்ணறிவு",
  "AI Workload Prediction": "AI பணிச்சுமை கணிப்பு",
  "Understand your current workload and plan your activities.": "உங்கள் தற்போதைய பணிச்சுமையைப் புரிந்து செயல்பாடுகளைத் திட்டமிடுங்கள்.",
  "YOUR CURRENT WORKLOAD": "உங்கள் தற்போதைய பணிச்சுமை",
  "Light Workload": "குறைந்த பணிச்சுமை",
  "Moderate Workload": "மிதமான பணிச்சுமை",
  "Heavy Workload": "அதிக பணிச்சுமை",
  "Pending Habits": "நிலுவைப் பழக்கங்கள்",
  "Total Pending": "மொத்த நிலுவை",
  "🎯 Workload Balancing Tips": "🎯 பணிச்சுமை சமநிலைக் குறிப்புகள்",
  "1. Complete important tasks before smaller activities.": "1. சிறிய செயல்களுக்கு முன் முக்கிய பணிகளை முடிக்கவும்.",
  "2. Divide large tasks into smaller steps.": "2. பெரிய பணிகளைச் சிறிய படிகளாகப் பிரிக்கவும்.",
  "3. Take short breaks to maintain focus.": "3. கவனத்தைத் தக்கவைக்க சிறிய இடைவேளைகள் எடுக்கவும்.",
  "🤖 GEMINI AI POWERED": "🤖 GEMINI AI மூலம் இயக்கப்படுகிறது",
  "✨ Generate AI Workload Prediction": "✨ AI பணிச்சுமை கணிப்பை உருவாக்கு",
  "📋 Your Personalized AI Report": "📋 உங்கள் தனிப்பட்ட AI அறிக்கை",
  "Add task": "பணியைச் சேர்",
  "Please tell me the task name.": "பணியின் பெயரைக் கூறுங்கள்.",
  "Task added successfully:": "பணி வெற்றிகரமாகச் சேர்க்கப்பட்டது:",
  "Great! You have no pending tasks.": "அருமை! நிலுவைப் பணிகள் எதுவும் இல்லை.",
  "Please enter your subjects.": "உங்கள் பாடங்களை உள்ளிடுங்கள்.",
  "Unable to generate your study plan.": "படிப்பு திட்டத்தை உருவாக்க முடியவில்லை.",
  "Unexpected AI response. Please try again.": "எதிர்பாராத AI பதில். மீண்டும் முயற்சிக்கவும்.",
  "1 hour": "1 மணி நேரம்",
  "2 hours": "2 மணி நேரம்",
  "3 hours": "3 மணி நேரம்",
  "4 hours": "4 மணி நேரம்",
  "5 hours": "5 மணி நேரம்",
  "6 hours": "6 மணி நேரம்",
  "8 hours": "8 மணி நேரம்"
}

const LanguageContext = createContext(null)
const originalNodes = new WeakMap()
const originalAttributes = new WeakMap()

function translatePage(root, language) {
  if (!root) return

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let node

  while ((node = walker.nextNode())) {
    let record = originalNodes.get(node)

    if (!record) {
      record = {
        original: node.nodeValue,
        last: node.nodeValue
      }
      originalNodes.set(node, record)
    } else if (node.nodeValue !== record.last) {
      record.original = node.nodeValue
    }

    const clean = record.original.trim()
    if (!clean) continue

    const translated = language === 'ta'
      ? (uiTamil[clean] || clean)
      : clean

    const nextValue = record.original.replace(clean, translated)

    if (node.nodeValue !== nextValue) {
      node.nodeValue = nextValue
    }

    record.last = nextValue
  }

  root.querySelectorAll?.(
    'input, textarea, button, [title], [aria-label]'
  ).forEach(el => {
    ;['placeholder', 'title', 'aria-label'].forEach(attr => {
      if (!el.hasAttribute(attr)) return

      let values = originalAttributes.get(el)

      if (!values) {
        values = {}
        originalAttributes.set(el, values)
      }

      if (!(attr in values)) {
        values[attr] = el.getAttribute(attr)
      }

      const original = values[attr]

      const translatedValue = language === 'ta'
        ? (uiTamil[original] || original)
        : original

      if (el.getAttribute(attr) !== translatedValue) {
        el.setAttribute(attr, translatedValue)
      }
    })
  })
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    () => localStorage.getItem('lifelens-language') || 'en'
  )

  function changeLanguage(newLanguage) {
    setLanguage(newLanguage)
    localStorage.setItem('lifelens-language', newLanguage)
  }

  function t(key) {
    return translations[language]?.[key] || translations.en[key] || key
  }

  useEffect(() => {
    // Translate the current page and newly rendered content.
    // Observe content changes only, not attributes.
    const observer = new MutationObserver(() => {
      translatePage(document.body, language)
    })

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    })

    translatePage(document.body, language)

    return () => {
      observer.disconnect()
    }
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
