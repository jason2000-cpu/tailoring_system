import { TextField } from "@mui/material"
import PropTypes from "prop-types"


function PaymentsForm({ register, errors }) {
    return (
        <div>
                <div className="space-y-2 md:space-y-0 md:grid grid-cols-2 gap-10 mb-1">
                    <div className="w-full">
                        <TextField
                            label="Total Amount"
                            fullWidth
                            required
                            margin="dense"
                            {...register('payments.totalAmount', { 
                                required: 'Paid Amount required.',
                                valueAsNumber: true,
                                validate: (value) => value == '' || (!isNaN(value) && Number.isFinite(Number(value))) || 'Must be a valid Number'
                                })}
                        />
                        {errors.payments?.totalAmount && <p className="text-[12px] text-[#ff0000a1]">{errors.payments.totalAmount.message}</p>}
                    </div>
                    <div>
                        <TextField
                            label="Paid Amount"
                            fullWidth
                            required
                            margin="dense"
                            {...register('payments.paidAmount', {
                                required: 'Paid Amount required. Enter 0 if not paid',
                                valueAsNumber: true,
                                validate: (value) => Number.isInteger(value) || 'Must be a Number'
                                })}
                        />
                        {errors.payments?.paidAmount && <p className="text-[12px] text-[#ff0000a1]">{errors.payments.paidAmount.message}</p>}
                    </div>
                </div>           
        </div>
    )
}

PaymentsForm.propTypes = {
    register: PropTypes.any.isRequired,
    errors: PropTypes.any.isRequired
}

export default PaymentsForm;