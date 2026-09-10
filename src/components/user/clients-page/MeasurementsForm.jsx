import { TextField } from "@mui/material";
import PropTypes from "prop-types";

function MeasurementsForm({ register, errors }) {
    return (
        <div>
                <div className="space-y-2 md:space-y-0 md:grid grid-cols-2 gap-10 mb-1">
                    <div className="w-full">
                        <TextField
                            label="Height"
                            fullWidth
                            required
                            margin="dense"
                            {...register('measurements.height', { required: 'Height measurements required.'})}
                        />
                        {errors.measurements?.height && <p className="text-[12px] text-[#ff0000a1]">{errors.measurements.height.message}</p>}
                    </div>
                    <div>
                        <TextField
                            label="Hand"
                            fullWidth
                            required
                            margin="dense"
                            {...register('measurements.hand', { required: 'Hand measurements required.'})}
                        />
                        {errors.measurements?.hand && <p className="text-[12px] text-[#ff0000a1]">{errors.measurements.hand.message}</p>}
                    </div>
                </div>
                <div className="space-y-2 md:space-y-0 md:grid grid-cols-2 gap-10 mb-1">
                    <div className="w-full">
                        <TextField
                            label="Chest"
                            fullWidth
                            required
                            margin="dense"
                            {...register('measurements.chest', { required: 'Chest measurements required.'})}
                        />
                        {errors.measurements?.chest && <p className="text-[12px] text-[#ff0000a1]">{errors.measurements.chest.message}</p>}
                    </div>
                    <div>
                        <TextField
                            label="Hips"
                            fullWidth
                            required
                            margin="dense"
                            {...register('measurements.hips', { required: 'Hips measurements required.'})}
                        />
                        {errors.measurements?.hips && <p className="text-[12px] text-[#ff0000a1]">{errors.measurements.hips.message}</p>}
                    </div>
                </div>
                <div className="space-y-2 md:space-y-0 md:grid grid-cols-2 gap-10">
                    <div className="w-full">
                        <TextField
                            label="Shoulders"
                            fullWidth
                            required
                            margin="dense"
                            {...register('measurements.shoulders', { required: 'Shoulders measurements required.'})}
                        />
                        {errors.measurements?.shoulders && <p className="text-[12px] text-[#ff0000a1]">{errors.measurements.shoulders.message}</p>}
                    </div>
                    <div>
                        <TextField
                            label="Waist"
                            fullWidth
                            required
                            margin="dense"
                            {...register('measurements.waist', { required: 'Waist measurements required.'})}
                        />
                        {errors.measurements?.waist && <p className="text-[12px] text-[#ff0000a1]">{errors.measurements.waist.message}</p>}
                    </div>
                </div>            
        </div>
    )
}

MeasurementsForm.propTypes = {
    register: PropTypes.any.isRequired,
    errors: PropTypes.any.isRequired
}

export default MeasurementsForm;