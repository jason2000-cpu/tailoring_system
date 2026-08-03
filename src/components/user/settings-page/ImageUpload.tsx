import React, { Dispatch, SetStateAction, useContext, useState } from 'react'
import { Avatar, Button } from '@mui/material'
import { CameraAlt } from "@mui/icons-material";
import { useMutation } from '@apollo/client';
import { UPDATE_PROFILE_PIC } from '../../../mutations/user';
import { StorageService } from '../../../firebaseStorage/handleImageUpload';
import AppContext from '../../../contexts/app/AppContext';


interface Props {
    setSelectedImage: Dispatch<SetStateAction<File>>
    setPreview: Dispatch<SetStateAction<string>>
    preview: string,
    selectedImage: File
}

function ImageUpload({ setSelectedImage, selectedImage, setPreview, preview }: Props ) {
    const [updateUserProfilePic, { loading, error }] = useMutation(UPDATE_PROFILE_PIC)
    const [hasChanges, setHasChanges] = useState<boolean> (false);
    const [uploadLoading, setUploadLoading] = useState(false);

    const { user } = useContext(AppContext);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setSelectedImage(file);
        setPreview(URL.createObjectURL(file))
        setHasChanges(true);
    }

    const handleSave = async () => {
        try {
            setUploadLoading(true);

            // const imageKey = await StorageService.uploadFile(selectedImage, user.id);

            const response = await updateUserProfilePic({
                variables: { image: selectedImage }
            });

            console.log("PROFILE PIC UPDATE RESPONSE >>>", response);
            setHasChanges(false);
        } catch (error) {
            console.log("ERROR UPDATING PROFILE PIC >>>", error);
        } finally {
            setUploadLoading(false);
        }
    }

    console.log("ERROR >>>", error);

    return (
        <div className="flex justify-center items-center gap-5 py-8 ">

            <div className="relative group">
                <Avatar
                    src={preview}
                    sx={{
                        width: 100,
                        height: 100,
                        border: "4px solid white",
                        boxShadow: "0 8px 20px rgba(0,0,0,.12)",
                    }}
                />

                <input
                    id="profile-pic"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageChange}
                />

                <label
                    htmlFor="profile-pic"
                    className="absolute inset-0 cursor-pointer rounded-full"
                >
                    <div className="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/35 transition flex items-center justify-center">
                        <CameraAlt
                            className="text-white opacity-0 group-hover:opacity-100 transition"
                        />
                    </div>
                </label>
            </div>

            {/* <p className="text-sm text-gray-500">
                Click your profile picture to change it
            </p> */}

            {hasChanges && (
                <Button
                    variant="contained"
                    color="primary"
                    disabled={loading}
                    onClick={handleSave}
                    sx={{
                        textTransform: "none",
                        borderRadius: 2,
                        px: 4,
                    }}
                >
                    {uploadLoading ? "Saving..." : "Save Changes"}
                </Button>
            )}

        </div>
    )
}

export default ImageUpload
