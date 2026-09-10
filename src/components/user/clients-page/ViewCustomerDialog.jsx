import { useState } from "react";
import PropTypes from "prop-types";
import { Dialog, DialogContentText, DialogTitle, Button } from "@mui/material";
import OrderDetailsView from "./OrderDetailsView";
import MeasurementsForm from "./MeasurementsForm";
import { useForm } from "react-hook-form";
import { useMutation, useQuery } from "@apollo/client";
import { ADD_MEASUREMENTS_MUTATION } from "../../../mutations/measurements";
import { ScaleLoadingSpinner } from "../UI/LoadingSpinner";
import { GET_BUSSINESS_CUSTOMERS_QUERY } from "../../../mutations/customers";
import AlertHandler from "../../AlertHandler";

function ViewCustomerDialog({ isViewOpen, viewRow, setIsViewOpen }) {
    const { refetch } = useQuery(GET_BUSSINESS_CUSTOMERS_QUERY);
    const [isOpen, setIsOpen ] = useState(false);
    const [ message, setMessage ] = useState('')
    const [ openAlert, setOpenAlert ] = useState(false);
    const [ severity, setSeverity ] = useState('')
    const[ isAddMeasurementsOpen, setIsAddMeasurementsOpen ] = useState(false);
    const [ addMeasurements, { loading }] = useMutation(ADD_MEASUREMENTS_MUTATION);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm();

    const handleDialogClose = () => setIsViewOpen(false)

    const onSubmit = async (data) => {
        try {
            const response = await addMeasurements({ variables: {
                input: {
                    clientId: Number(viewRow?.id),
                    ...data.measurements
                }
            }});
            const { status, message } = response.data.addMeasurements;

            if(status === 'Success') {
                setMessage(message)
                setOpenAlert(true);
                setSeverity('success')
                await refetch();
                reset();
                handleDialogClose()
            } else {
                setMessage(message)
                setOpenAlert(true);
                setSeverity('error')
            }

        } catch(error) {
            console.log(error.message)
            setMessage(error.message)
            setOpenAlert(true);
            setSeverity('error')
        }
    }
    

    return (
        <Dialog fullWidth={true} maxWidth={"sm"} open={isViewOpen} onClose={handleDialogClose}>
            <DialogTitle>
                View Customer
            </DialogTitle>
            <DialogContentText>
                <div className="mx-4">
                    <span className="flex justify-end my-4 font-bold mx-10">ID#  {viewRow?.id}</span>
                    <div>
                        <span className="font-bold underline underline-offset-4 text-light-green ">Personal Details</span>
                        <div className="my-4 ml-4 grid grid-cols-1 md:grid-cols-2 gap-2">
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold">First Name</span>
                                <span className="ml-4">{viewRow?.Fname}</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold">Second Name</span>
                                <span className="ml-4">{viewRow?.Sname}</span>
                            </div>
                        </div>
                        <div className="my-4 ml-4 grid grid-cols-1 md:grid-cols-2 gap-2">
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold">Email</span>
                                <span className="ml-4">{viewRow?.email || "No Email"}</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold">Phone</span>
                                <span className="ml-4">{viewRow?.phone}</span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <span className="font-bold underline underline-offset-4 text-light-green ">Measurements</span>
                        {
                            viewRow?.measurements ? (
                                <div>
                                    <div className="my-4 ml-4 grid grid-cols-1 md:grid-cols-2 gap-2">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-semibold">Height</span>
                                            <span className="ml-4">{viewRow?.measurements?.height}</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-semibold">Hand</span>
                                            <span className="ml-4">{viewRow?.measurements?.hand}</span>
                                        </div>
                                    </div>
                                    <div className="my-4 ml-4 grid grid-cols-1 md:grid-cols-2 gap-2">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-semibold">Shoulders</span>
                                            <span className="ml-4">{viewRow?.measurements?.shoulders}</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-semibold">Chest</span>
                                            <span className="ml-4">{viewRow?.measurements?.chest}</span>
                                        </div>
                                    </div>
                                    <div className="my-4 ml-4 grid grid-cols-1 md:grid-cols-2 gap-2">
                                        <div className="flex flex-col">
                                            <span className="font-semibold">Waist</span>
                                            <span className="ml-4">{viewRow?.measurements?.waist}</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="font-semibold">Hips</span>
                                            <span className="ml-4">{viewRow?.measurements?.hips}</span>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className=" ">
                                    {
                                        !isAddMeasurementsOpen && (
                                            <div className=" my-6 flex flex-col items-center justify-center space-y-2">
                                                <span>No Measurements for this client...</span>
                                                <Button
                                                    sx={{ paddingX: 1, paddingY: 0, fontSize: "12px"}}
                                                    onClick={() => setIsAddMeasurementsOpen(true)} variant="outlined">Add</Button>
                                            </div>
                                        )
                                    }
                                    {
                                        isAddMeasurementsOpen && (
                                            <div>
                                                <MeasurementsForm  register={register} errors={errors}/>
                                                <div className="space-x-4 mt-4">
                                                    <Button 
                                                        variant="outlined" 
                                                        sx={{ paddingX: 1, paddingY: 0}} onClick={handleSubmit(onSubmit)}
                                                        >
                                                        Save
                                                    </Button>
                                                    <Button 
                                                        variant="outlined" 
                                                        sx={{ paddingX: 1, paddingY: 0, border: '1px solid #800000', color: '#800000'}} 
                                                        onClick={()=> setIsAddMeasurementsOpen(false)}
                                                        >
                                                        Cancel
                                                    </Button>
                                                </div>
                                                {
                                                    loading && <ScaleLoadingSpinner loading={loading} />
                                                }
                                            </div>
                                        )
                                    }
                                </div>
                            )
                        }
                    </div>
                    <div className="mt-10 mb-4">
                        <Button
                            variant="outlined"
                            onClick={() => setIsOpen(!isOpen)}
                            >
                            { 
                                isOpen ? 'Close Order Details': 'View Order Details'
                            }

                        </Button>
                    </div>
                    {
                        isOpen && <OrderDetailsView  clientId={viewRow?.id} />
                    }
                </div>
            </DialogContentText>
            <AlertHandler setOpenAlert={setOpenAlert} openAlert={openAlert} severity={severity} message={message} />
        </Dialog>
    )
}

ViewCustomerDialog.propTypes = {
    isViewOpen: PropTypes.bool.isRequired,
    viewRow: PropTypes.object.isRequired,
    setIsViewOpen: PropTypes.func.isRequired
}

export default ViewCustomerDialog;
