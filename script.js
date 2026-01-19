document.addEventListener('DOMContentLoaded', function () {
  const calendarEl = document.getElementById('calendar');
  const menu = document.getElementById('eventMenu');

  const calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: 'timeGridWeek',
    initialDate: '2026-01-19',
    timeZone: 'Asia/Karachi', // GMT+5
    nowIndicator: false,
    allDaySlot: false,
    slotMinTime: '16:00:00',
    slotMaxTime: '22:00:00',
    slotDuration: '00:30:00',
    slotLabelInterval: '01:00',
    height: 'auto',
    slotLabelFormat: {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    },
    eventTimeFormat: {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    },

    headerToolbar: {
      left: 'today prev,next title',
      center: '',
      right: 'confirmedFilter,weeklyFilter,singleFilter'
    },
    
    dayHeaderContent: function(arg) {
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const dayName = dayNames[arg.date.getDay()];
      const dayNum = arg.date.getDate();
      return dayName + ' ' + dayNum;
    },
    
    customButtons: {
      confirmedFilter: {
        text: '✓ Confirmed',
        click: function() {
          console.log('Confirmed filter clicked');
        }
      },
      weeklyFilter: {
        text: '📅 Weekly',
        click: function() {
          console.log('Weekly filter clicked');
        }
      },
      singleFilter: {
        text: '📋 Single',
        click: function() {
          console.log('Single filter clicked');
        }
      }
    },

    events: [
      {
        title: 'Ashley Maroa',
        start: '2026-01-19T18:30:00',
        end: '2026-01-19T19:20:00',
        extendedProps: {
          avatar: 'https://i.pravatar.cc/40?img=47'
        }
      },
      {
        title: 'Marcus Chen',
        start: '2026-01-20T17:00:00',
        end: '2026-01-20T18:00:00',
        extendedProps: {
          avatar: 'https://i.pravatar.cc/40?img=12'
        }
      },
    //   {
    //     title: 'Sarah Williams',
    //     start: '2026-01-20T19:30:00',
    //     end: '2026-01-20T20:30:00',
    //     extendedProps: {
    //       avatar: 'https://i.pravatar.cc/40?img=32'
    //     }
    //   },
    //   {
    //     title: 'David Rodriguez',
    //     start: '2026-01-21T16:30:00',
    //     end: '2026-01-21T17:30:00',
    //     extendedProps: {
    //       avatar: 'https://i.pravatar.cc/40?img=15'
    //     }
    //   },
      {
        title: 'Emma Thompson',
        start: '2026-01-21T20:00:00',
        end: '2026-01-21T21:00:00',
        extendedProps: {
          avatar: 'https://i.pravatar.cc/40?img=45'
        }
      },
      {
        title: 'James Anderson',
        start: '2026-01-22T17:30:00',
        end: '2026-01-22T18:30:00',
        extendedProps: {
          avatar: 'https://i.pravatar.cc/40?img=8'
        }
      },
    //   {
    //     title: 'Lisa Martinez',
    //     start: '2026-01-23T16:00:00',
    //     end: '2026-01-23T17:00:00',
    //     extendedProps: {
    //       avatar: 'https://i.pravatar.cc/40?img=28'
    //     }
    //   },
    //   {
    //     title: 'Michael Brown',
    //     start: '2026-01-23T18:00:00',
    //     end: '2026-01-23T19:00:00',
    //     extendedProps: {
    //       avatar: 'https://i.pravatar.cc/40?img=19'
    //     }
    //   },
    //   {
    //     title: 'Sophia Taylor',
    //     start: '2026-01-24T17:00:00',
    //     end: '2026-01-24T18:00:00',
    //     extendedProps: {
    //       avatar: 'https://i.pravatar.cc/40?img=36'
    //     }
    //   },
    //   {
    //     title: 'Daniel Lee',
    //     start: '2026-01-24T19:00:00',
    //     end: '2026-01-24T20:00:00',
    //     extendedProps: {
    //       avatar: 'https://i.pravatar.cc/40?img=22'
    //     }
    //   },
    //   {
    //     title: 'Olivia Garcia',
    //     start: '2026-01-25T16:30:00',
    //     end: '2026-01-25T17:30:00',
    //     extendedProps: {
    //       avatar: 'https://i.pravatar.cc/40?img=41'
    //     }
    //   }
    ],

    eventContent: function (arg) {
      return {
        html: `
          <div class="event-card">
            <img src="${arg.event.extendedProps.avatar}" class="event-avatar" />
            <div class="event-time">${arg.timeText}</div>
            <div class="event-name">${arg.event.title}</div>
            <svg class="event-icon" width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="3" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.2"/>
              <path d="M2 6H14" stroke="currentColor" stroke-width="1.2"/>
              <path d="M5 1V5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
              <path d="M11 1V5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
            </svg>
          </div>
        `
      };
    },

    eventClick: function (info) {
      info.jsEvent.preventDefault();

      // Get the event element's position
      const eventRect = info.el.getBoundingClientRect();
      
      menu.style.display = 'block';
      
      // Position menu to the right of the event card
      let left = eventRect.right + 10; // 10px gap
      let top = eventRect.top;
      
      // Check if menu would go off-screen on the right
      const menuWidth = 240;
      if (left + menuWidth > window.innerWidth) {
        // Position to the left of the event instead
        left = eventRect.left - menuWidth - 10;
      }
      
      // Check if menu would go off-screen at the bottom
      menu.style.left = left + window.scrollX + 'px';
      menu.style.top = top + window.scrollY + 'px';
      
      // After displaying, check actual height and adjust if needed
      setTimeout(() => {
        const menuRect = menu.getBoundingClientRect();
        if (menuRect.bottom > window.innerHeight) {
          menu.style.top = (window.innerHeight - menuRect.height - 10 + window.scrollY) + 'px';
        }
      }, 0);
    }
  });

  calendar.render();

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.fc-event')) {
      menu.style.display = 'none';
    }
  });
});
