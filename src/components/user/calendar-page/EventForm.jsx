import { useForm, Controller } from "react-hook-form";
import { ScaleLoader } from "react-spinners";
import { Dialog, DialogActions, DialogContent, DialogTitle, TextField, Button } from "@mui/material";
import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useMutation } from "@apollo/client";
import { ADD_USER_EVENT_MUTATION } from "../../../mutations/eventsMutation";
import AlertHandler from "../../AlertHandler";

const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "red",
};

function EventForm({ 
  isEventDialogOpen, 
  setIsEventDialogOpen, 
  selectedEvent, 
  onUpdateEvent, 
  onDeleteEvent,
  refetch
}) {
  const { handleSubmit, reset, control, setValue, register, formState: { errors } } = useForm();
  const [ addEvent, { loading }] = useMutation(ADD_USER_EVENT_MUTATION);
  const [ message, setMessage ] = useState('')
  const [ openAlert, setOpenAlert ] = useState(false);
  const [ severity, setSeverity ] = useState('')

  useEffect(() => {
    if (selectedEvent) {
      setValue("description", selectedEvent.description);
      setValue("start", new Date(selectedEvent.start));
      setValue("end", new Date(selectedEvent.end));;
    }
  }, [selectedEvent, setValue]);

  const onSubmit = async(data) => {
    if (selectedEvent) {
      onUpdateEvent({ ...selectedEvent, ...data });
    } else {
      console.log("EVENT DATA:::", data)
      try {
        const response = await addEvent({ variables: {...data}})
        const { status, message } = response.data.addEvent;

        if(status === 'Success') {
          await refetch();
          setMessage(message)
          setOpenAlert(true);
          setSeverity('success')
          reset();
          setIsEventDialogOpen(false);
        }


      }catch(error) {
        console.log(error)
        setMessage(error.message)
        setOpenAlert(true);
        setSeverity('error')
      }
    }
  
  };

  const handleDelete = () => {
    if (selectedEvent) {
      onDeleteEvent(selectedEvent.id);
      setIsEventDialogOpen(false);
    }
  };

  return (
    <div>
      <Dialog fullWidth={true} maxWidth={"sm"} open={isEventDialogOpen} onClose={() => setIsEventDialogOpen(false)}>
        <DialogTitle>{selectedEvent ? "Update Event" : "Add New Event"}</DialogTitle>
        <DialogContent>
          <div className="">
            <div>
              <TextField
                label="Event Title"
                fullWidth
                required
                margin="dense"
                {...register("title", { required: "Title is required." })}
              />
              {errors.title && <p className="text-[12px] text-[#ff0000a1]">{errors.title.message}</p>}
            </div>
            <div>
              <textarea 
                  className="border w-full my-2 rounded h-24 p-2" 
                  placeholder="(optional) Event Description here... " 
                  {...register('description')}
                  />
            </div>


            <div id="calendar" className="md:grid grid-cols-2 gap-28 mt-2">
              <div>
                <Controller
                  name="start"
                  control={control}
                  rules={{ required: "Start Date & Time required." }}
                  render={({ field }) => (
                    <DatePicker
                      {...field}
                      selected={field.value}
                      dateFormat="Pp"
                      minDate={new Date()}
                      className="p-2 border rounded w-full"
                      placeholderText="Start Date & Time"
                      withPortal
                      showIcon
                      toggleCalendarOnIconClick
                      isClearable
                    />
                  )}
                />
                {errors.start && <p className="text-[12px] text-[#ff0000a1]">{errors.start.message}</p>}
              </div>
              <div>
                <Controller
                  name="end"
                  control={control}
                  rules={{ required: "End Date & Time required." }}
                  render={({ field }) => (
                    <DatePicker
                      {...field}
                      selected={field.value}
                      dateFormat="Pp"
                      minDate={new Date()}
                      className="p-2 border rounded w-full "
                      placeholderText="End Date & Time"
                      popperPlacement="top-end"
                      withPortal
                      showIcon
                      toggleCalendarOnIconClick
                      isClearable
                    />
                  )}
                />
                {errors.end && <p className="text-[12px] text-[#ff0000a1]">{errors.end.message}</p>}
              </div>
            </div>
          </div>
        </DialogContent>
        <DialogActions>
          {selectedEvent && (
            <Button onClick={handleDelete} variant="outlined" color="error">
              Delete
            </Button>
          )}
          <Button onClick={() => setIsEventDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmit(onSubmit)} variant="contained" color="primary">
            {selectedEvent ? "Update Event" : "Add Event"}
          </Button>
        </DialogActions>

        {loading && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[gray] bg-opacity-50">
            <div className="sweet-loading">
              <ScaleLoader
                color={"#1C4532"}
                loading={loading}
                cssOverride={override}
                size={40}
                aria-label="Loading Spinner"
                data-testid="loader"
              />
            </div>
          </div>
        )}
      </Dialog>
      <AlertHandler severity={severity} openAlert={openAlert} setOpenAlert={setOpenAlert} message={message} />
    </div>
  );
}

EventForm.propTypes = {
  isEventDialogOpen: PropTypes.bool.isRequired,
  setIsEventDialogOpen: PropTypes.func.isRequired,
  selectedEvent: PropTypes.object,
  onUpdateEvent: PropTypes.func.isRequired,
  onDeleteEvent: PropTypes.func.isRequired,
  refetch: PropTypes.func.isRequired,
};

export default EventForm;
