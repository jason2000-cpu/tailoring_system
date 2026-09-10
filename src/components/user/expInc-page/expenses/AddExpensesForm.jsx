import { useForm } from "react-hook-form"
import { 
    Dialog, DialogActions, 
    DialogContent, DialogTitle, 
    TextField, Button, Select,
    InputLabel, MenuItem, FormControl
} from "@mui/material";
import PropTypes from "prop-types";
import { useMutation, useQuery } from "@apollo/client";
import { ADD_BUSINESS_EXPENSE_MUTATION, GET_LAST_30D_EXPENSES } from "../../../../mutations/expenses";
import { ScaleLoadingSpinner } from "../../UI/LoadingSpinner";
import { useAlert } from "../../../../hooks/useAlert";


function AddExpensesForm({ isAddExpenseOpen, setIsAddExpenseOpen, refetch  }) {
    const { refetch: refreshExpensesStat } = useQuery(GET_LAST_30D_EXPENSES);
    const [ addExpense, { loading }] = useMutation(ADD_BUSINESS_EXPENSE_MUTATION);
    const {
        handleSubmit,
        reset,
        register,
        formState: { errors }
    } = useForm();

    const { notify } = useAlert();

    const onSubmit = async (data) => {
        console.log(data)
        try {
            const response = await addExpense({ 
                variables: {
                    input: {...data}
                }
            })
            const { success, message } = response.data.addExpense;

            notify(message, success ? 'success': 'error');
            
            if(success) {
                reset();
                await refetch();
                await refreshExpensesStat();
                setIsAddExpenseOpen(false)
            }

        } catch (error) {
            console.log(error.message);
            notify(error.message, 'error');
        }
    }

    return (
        <Dialog fullWidth={true} maxWidth={"sm"} open={isAddExpenseOpen} onClose={() => setIsAddExpenseOpen(false)}>
            <DialogTitle>Add Expenses</DialogTitle>
            <DialogContent>
                <div className="space-y-2 md:space-y-0 md:grid grid-cols-2 gap-10 mb-1">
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
                                <MenuItem value={'Bills'}>Bills</MenuItem>
                                <MenuItem value={'Purchases'}>Purchases</MenuItem>
                                <MenuItem value={'miscellaneous'}>miscellaneous</MenuItem>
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
            <Button onClick={() => setIsAddExpenseOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit(onSubmit)} variant="contained" color="primary">
                Save
            </Button>
            </DialogActions>

            {loading && <ScaleLoadingSpinner loading={loading} /> }

        </Dialog>
    )
}

AddExpensesForm.propTypes = {
    isAddExpenseOpen: PropTypes.bool.isRequired,
    setIsAddExpenseOpen: PropTypes.func.isRequired,
    refetch: PropTypes.func.isRequired
}

export default  AddExpensesForm;
