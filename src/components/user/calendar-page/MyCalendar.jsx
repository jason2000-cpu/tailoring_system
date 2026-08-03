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
      if (event.type === "order") backgroundColor = "#718096";
      if (event.type === "fitting") backgroundColor = "#718096";
      if (event.type === "payment") backgroundColor = "#718096";
  
      return {
        style: { backgroundColor, color: "white", borderRadius: "5px", padding: "2px" },
      };
    };
    
    return (
        <div className="h-[78vh] w-[22.5rem] md:w-full">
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
            onShowMore={(events) => this.setState({ showModal: true, events })}
          />
        </div>
    )
}

MyCalendar.propTypes = {
  events: PropTypes.array.isRequired,
  handleSelectEvent: PropTypes.func.isRequired
}

export default MyCalendar;
