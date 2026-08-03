import { useEffect, useState } from "react";
import MyCalendar from "../components/user/calendar-page/MyCalendar";
import EventForm from "../components/user/calendar-page/EventForm";
import { useMutation, useQuery } from "@apollo/client";
import { GET_USER_EVENTS_QUERY, UPDATE_USER_EVENT_MUTATION,DELETE_USER_EVENT_MUTATION } from "../mutations/events";
import Layout from "../components/Layout";
import { useAlert } from "../hooks/useAlert";


const CalendarPage = () => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isEventDialogOpen, setIsEventDialogOpen] = useState(false);
  const { data, error, refetch } = useQuery(GET_USER_EVENTS_QUERY)
  const [ updateEvent ] = useMutation(UPDATE_USER_EVENT_MUTATION);
  const [ deleteEvent ] = useMutation(DELETE_USER_EVENT_MUTATION)

  const { notify } = useAlert();

  useEffect(()=>{
    if(data) {
      const { data:userEvents } = data.getAllUserEvents
      setEvents(userEvents)
    }

    if (error) notify(error, "error");
  }, [data, error, notify ])

  const handleSelectEvent = (event) => {
    setIsEventDialogOpen(true)
    setSelectedEvent(event); 
  };

  const handleUpdateEvent = async (data) => {
    console.log("Event to Update::",data)
    try {
      const response = await updateEvent({ variables: {
        input: {
          eventId: data.id,
          description: data.description,
          start: data.start,
          end: data.end
        }
      }})

      const { success, message } = response.data.updateEvent;

      notify(message, success ? 'success': 'error');
      if (success) {
        await refetch();
        setIsEventDialogOpen(false);
      }
    
    }catch(error) {
      notify(error.message, 'error');
    }
  };

  const handleDeleteEvent = async (eventId) => {
    try {
      const response =  await deleteEvent({ variables: { eventId: eventId }})
      const { success, message } = response.data.deleteEvent;

      notify(message, success ? 'success': 'error');
      
      if (success) await refetch(); 

    } catch(error) {
      console.log(error)
      notify(error.message, 'error');
    }
  };

  return (
    <Layout>
        <div className="p-2 md:p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold mb-4">Your Schedules</h2>
                <button
                  onClick={() => setIsEventDialogOpen(true)}
                  className="border px-2 rounded py-1 bg-light-green text-custom-white"
                >
              Add Event</button>
          </div>

          <EventForm
            isEventDialogOpen={isEventDialogOpen}
            setIsEventDialogOpen={setIsEventDialogOpen}
            selectedEvent={selectedEvent}
            onUpdateEvent={handleUpdateEvent}
            onDeleteEvent={handleDeleteEvent}
            refetch={refetch}
          />

          <MyCalendar events={events} handleSelectEvent={handleSelectEvent} />
        </div>
    </Layout>
  );
};

export default CalendarPage;
