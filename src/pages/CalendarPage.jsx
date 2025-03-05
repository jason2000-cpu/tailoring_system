import { useEffect, useState } from "react";
import MyCalendar from "../components/user/calendar-page/MyCalendar";
import EventForm from "../components/user/calendar-page/EventForm";
import { useMutation, useQuery } from "@apollo/client";
import { GET_USER_EVENTS_QUERY, UPDATE_USER_EVENT_MUTATION,DELETE_USER_EVENT_MUTATION } from "../mutations/eventsMutation";
import Layout from "../components/Layout";
import AlertHandler from "../components/AlertHandler";


const CalendarPage = () => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isEventDialogOpen, setIsEventDialogOpen] = useState(false);
  const { data, refetch } = useQuery(GET_USER_EVENTS_QUERY)
  const [ updateEvent ] = useMutation(UPDATE_USER_EVENT_MUTATION);
  const [ deleteEvent ] = useMutation(DELETE_USER_EVENT_MUTATION)
  const [ message, setMessage ] = useState('')
  const [ openAlert, setOpenAlert ] = useState(false);
  const [ severity, setSeverity ] = useState('')


  useEffect(()=>{
    if(data) {
      console.log(data.getAllUserEvents.events)
      setEvents(data.getAllUserEvents.events)
    }
  }, [data])

  const handleSelectEvent = (event) => {
    setIsEventDialogOpen(true)
    setSelectedEvent(event); 
  };

  const handleUpdateEvent = async (data) => {
    console.log("Event to Update::",data)
    try {
      const response = await updateEvent({ variables: {
        eventId: Number(data.id),
        description: data.description,
        start: data.start,
        end: data.end
      }})

      const { status, message } = response.data.updateEvent;

      if (status === 'Success') {
        await refetch(); 
        setMessage(message)
        setOpenAlert(true);
        setSeverity('success')
      }
    
    }catch(error) {
      setMessage(error.message)
      setOpenAlert(true);
      setSeverity('error')
    }
  };

  const handleDeleteEvent = async (eventId) => {
    try {
      const response =  await deleteEvent({ variables: { eventId: Number(eventId) }})
      const { status, message } = response.data.deleteEvent;
      
      alert(message)
      if (status === 'Success') {
        await refetch(); 
        setMessage(message)
        setOpenAlert(true);
        setSeverity('success')
      }


    } catch(error) {
      console.log(error)
      setMessage(error.message)
      setOpenAlert(true);
      setSeverity('error')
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
          <AlertHandler openAlert={openAlert} setOpenAlert={setOpenAlert} severity={severity} message={message} />

        </div>
    </Layout>
  );
};

export default CalendarPage;
