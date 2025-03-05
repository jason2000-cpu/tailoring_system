import { useState } from "react";
import { useForm } from "react-hook-form"
import { 
    Dialog, DialogActions, 
    DialogContent, DialogTitle, 
    TextField, Button, Select,
    MenuItem, FormControl, InputLabel 
} from "@mui/material";
import PropTypes from "prop-types";
import { useMutation, useQuery } from "@apollo/client";
import { ADD_BUSINESS_INCOME_MUTATION, GET_LAST_30D_INCOME } from "../../../../mutations/incomeMutations";
import AlertHandler from "../../../AlertHandler";
import { ScaleLoadingSpinner } from "../../UI/LoadingSpinner";


function AddIncomeForm({ isAddIncomeOpen, setIsAddIncomeOpen, refetch  }) {
    const { refetch: refreshIncomeStat } = useQuery(GET_LAST_30D_INCOME);
    const [ addIncome, { loading }] = useMutation(ADD_BUSINESS_INCOME_MUTATION);
    const [ message, setMessage ] = useState('')
    const [ openAlert, setOpenAlert ] = useState(false);
    const [ severity, setSeverity ] = useState('')
    const {
        handleSubmit,
        reset,
        register,
        formState: { errors }
    } = useForm();


    const onSubmit = async (data) => {
        console.log(data)
        try {
            const response = await addIncome({ 
                variables: {...data}
            })
            const { status, message } = response.data.addIncome;
            console.log(status, message);
            
            if(status === 'Success') {
                reset();
                setMessage(message)
                setOpenAlert(true);
                setSeverity('success')
                await refetch();
                await refreshIncomeStat();
                setIsAddIncomeOpen(false)
            }

        } catch (error) {
            console.log(error.message);
            setMessage(error.message)
            setOpenAlert(true);
            setSeverity('error')
        }
    }

    return (
        <div>
            <Dialog fullWidth={true} maxWidth={"sm"} open={isAddIncomeOpen} onClose={() => setIsAddIncomeOpen(false)}>
                <DialogTitle>Add Income</DialogTitle>
                <DialogContent>
                    <div className="md:grid grid-cols-2 gap-10 mb-1">
                    <div className="w-full">
                            <FormControl fullWidth  sx={{ marginTop: "9px"}}>
                                <InputLabel id="demo-simple-select-label" className="z-10">Category</InputLabel>
                                <Select
                                    // className="w-full"
                                    labelId="demo-simple-select-label"
                                    id="demo-simple-select"
                                    label="Age"
                                    {...register('category', { required: 'Category is required.'})}
                                >
                                    <MenuItem value={'Customer Orders'}>Customer Orders</MenuItem>
                                    <MenuItem value={'Others'}>Others</MenuItem>
                                </Select>
                            </FormControl>
                            {errors.category && <p className="text-[12px] text-[#ff0000a1]">{errors.category.message}</p>}
                        </div>

                        <div>
                            <TextField
                                label="Amount"
                                fullWidth
                                margin="dense"
                                {...register('amount', { 
                                    required: 'Amount required.',
                                    valueAsNumber: true,
                                    validate: (value) => Number.isInteger(value) || 'Must be a Number'
                                    })}
                            />
                            {errors.amount && <p className="text-[12px] text-[#ff0000a1]">{errors.amount.message}</p>}
                        </div>
                    </div>
                    <div>
                        <textarea 
                            className="border w-full my-2 rounded h-24 p-2" 
                            placeholder="(optional) Income Description here... " 
                            {...register('description')}
                            />
                    </div>

                </DialogContent>
                <DialogActions>
                <Button onClick={() => setIsAddIncomeOpen(false)}>Cancel</Button>
                <Button onClick={handleSubmit(onSubmit)} variant="contained" color="primary">
                    Save
                </Button>
                </DialogActions>

                {loading && <ScaleLoadingSpinner loading={loading} /> }
            </Dialog>
            <AlertHandler 
                severity={severity} 
                openAlert={openAlert} 
                setOpenAlert={setOpenAlert} 
                message={message} 

                />
        </div>
    )
}

AddIncomeForm.propTypes = {
    isAddIncomeOpen: PropTypes.bool.isRequired,
    setIsAddIncomeOpen: PropTypes.func.isRequired,
    refetch: PropTypes.func.isRequired
}

export default  AddIncomeForm;