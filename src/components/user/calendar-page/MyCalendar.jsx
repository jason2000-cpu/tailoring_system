import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import PropTypes from "prop-types";
import { useMemo } from "react";

const localizer = momentLocalizer(moment)

function MyCalendar({ events, handleSelectEvent }) {
    const formattedEvents = useMemo(() => {
      return events?.map(event => ({
          ...event,
          start: new Date(event.start),
          end: new Date(event.end)
        }))
    }, [ events ]);

    const eventStyleGetter = (event) => {
      let backgroundColor = "#1C4532";
      if (event.type === "order") backgroundColor = "#37517E";
      if (event.type === "fitting") backgroundColor = "#D97706";
      if (event.type === "payment") backgroundColor = "#16A34A";

      return {
        style: { backgroundColor, color: "white", borderRadius: "6px", padding: "2px 6px", border: "none" },
      };
    };

    return (
        <div className="h-[70vh] md:h-[78vh] w-full bg-white rounded-xl border border-gray-100 shadow-sm p-2 md:p-4">
          <Calendar
            events={formattedEvents}
            startAccessor="start"
            endAccessor="end"
            style={{ height: '100%' }}
            eventPropGetter={eventStyleGetter}
            step={60}
            localizer={localizer}
            defaultDate={new Date()}
            popup={true}
            onSelectEvent={handleSelectEvent}
          />
        </div>
    )
}

MyCalendar.propTypes = {
  events: PropTypes.array.isRequired,
  handleSelectEvent: PropTypes.func.isRequired
}

export default MyCalendar;
