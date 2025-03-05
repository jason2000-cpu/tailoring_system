import { Skeleton, Typography } from "@mui/material";

const ProfileImageSkeleton = () => {
  return (
    <div className="flex items-center justify-center space-x-2">
      <Skeleton variant="circular" width={30} height={30} />
      <Typography variant="h6">
        <Skeleton width={100} height={25} />
      </Typography>
    </div>
  );
};

export default ProfileImageSkeleton;
