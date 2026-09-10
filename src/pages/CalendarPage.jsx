import { useEffect, useState } from "react";
import MyCalendar from "../components/user/calendar-page/MyCalendar";
import EventForm from "../components/user/calendar-page/EventForm";
import { useMutation, useQuery } from "@apollo/client";
import { GET_USER_EVENTS_QUERY, UPDATE_USER_EVENT_MUTATION,DELETE_USER_EVENT_MUTATION } from "../mutations/events";
import UserLayout from "../components/user/userLayout";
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

    if (error) notify(error.message, "error");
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
    <UserLayout>
        <div className="p-4 md:p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-heading font-bold text-custom-black">Your Schedules</h2>
                <button
                  onClick={() => setIsEventDialogOpen(true)}
                  className="px-4 py-2 rounded-lg text-sm font-semibold bg-green-600 text-white hover:bg-green-700 transition-colors"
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
    </UserLayout>
  );
};

export default CalendarPage;
