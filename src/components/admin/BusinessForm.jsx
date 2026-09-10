import { TextField } from "@mui/material"
import PropTypes from "prop-types"


function BusinessForm({ register, errors }) {
    return (
        <div>
                <div className="space-y-2 md:space-y-0 md:grid grid-cols-2 gap-10 mb-1">
                    <div className="w-full">
                        <TextField
                            label="Business Name"
                            fullWidth
                            required
                            margin="dense"
                            {...register('business.name', { 
                                required: 'Business name is required.',
                                })}
                        />
                        {errors.business?.name && <p className="text-[12px] text-[#ff0000a1]">{errors.business.name.message}</p>}
                    </div>
                    <div>
                        <TextField
                            label="Business Email"
                            fullWidth
                            required
                            margin="dense"
                            {...register('business.email', {
                                pattern: {
                                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                    message: 'Please enter a valid email',
                                },
                            })}
                        />
                        {errors.business?.email && <p className="text-[12px] text-[#ff0000a1]">{errors.business.email.message}</p>}
                    </div>
                </div>
                <div className="space-y-2 md:space-y-0 md:grid grid-cols-2 gap-10 mb-1">
                    <div className="w-full">
                        <TextField
                            label="Business Phone"
                            fullWidth
                            required
                            margin="dense"
                            {...register('business.phone', { 
                                required: 'Paid Amount required.',
                                })}
                        />
                        {errors.business?.phone && <p className="text-[12px] text-[#ff0000a1]">{errors.business.phone.message}</p>}
                    </div>
                    <div>
                        <TextField
                            label="Business Address"
                            fullWidth
                            required
                            margin="dense"
                            {...register('business.address', {
                                required: 'Business Address is required',
                            })}
                        />
                        {errors.business?.address && <p className="text-[12px] text-[#ff0000a1]">{errors.business.address.message}</p>}
                    </div>
                </div>            
        </div>
    )
}

BusinessForm.propTypes = {
    register: PropTypes.any.isRequired,
    errors: PropTypes.any.isRequired
}

export default BusinessForm;