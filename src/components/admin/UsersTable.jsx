import PropTypes from "prop-types";
import { useState } from "react";
import { Paper, Avatar, Button } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useMutation, useQuery } from "@apollo/client";
import { FETCH_ALL_USERS_QUERY, TOGGLE_ACTIVATION_MUTATION } from "../../mutations/userMutations";
import { ScaleLoadingSpinner } from "../user/UI/LoadingSpinner";
import AlertHandler from "../AlertHandler";

function UsersTable({ filteredRows, handleSelectionChange }) {
    const [ message, setMessage ] = useState('')
    const [ openAlert, setOpenAlert ] = useState(false);
    const [ severity, setSeverity ] = useState('');

    const { refetch } = useQuery(FETCH_ALL_USERS_QUERY);
    const [ toggleActivation, { loading }] = useMutation(TOGGLE_ACTIVATION_MUTATION);

    const handleActivation = async (row) => {
      try {
        const response = await toggleActivation({ variables: { userId: Number(row.id) }})
        const { status, message } = response.data.toggleActivation;
        // console.log(status, message)
        if (status === 'Success') {
          setMessage(message)
          setOpenAlert(true);
          setSeverity('success')
          await refetch();
        }

      }catch(error) {
        console.log(error.message)
        setMessage(error.message)
        setOpenAlert(true);
        setSeverity('error')
      }
    }

    const columns = [
      { field: 'id', headerName: 'ID', width: 50 },
      {
        field: 'customer',
        headerName: 'Client',
        width: 150,
        renderCell: (params) => {
            const user = params.row;
            return (
                <div className="h-full">
                    <div className="flex items-center h-full space-x-2">
                        {
                            user?.profile_url ? <img className="h-9 w-8 rounded-full" src={user?.profile_url} alt={user?.Fname} /> :
                            <Avatar src={user?.profile_url} sx={{ width: 30, height: 30 }} />
                        }
                        <span className='flex flex-col text-sm font-DMsans font-medium'>
                            <span>{user.Fname}</span>
                            <span>{user.Sname}</span>
                        </span>
                    </div>
                </div>
            )
        },
      },
      { 
        field: 'phone', 
        headerName: 'Phone', 
        width: 200, 
        renderCell: (params) => (
            <div className="pr-2">{ params.row.phone? params.row.phone : "No Phone Number"}</div>
        ),
        type: "number"
       },
      {
        field: 'email',
        headerName: 'Email',
        width: 150,
      }
      ,
      {
        field: 'business',
        headerName: 'Business',
        width: 250,
        renderCell: (params) => {
          const business = params.row.business;
          return (
            <div className="h-full">
                <div className="flex items-center h-full space-x-2">
                    {
                        business?.logo ? <img className="h-9 w-8 rounded-full" src={business?.logo} alt={business?.name} /> :
                        <Avatar src={business?.logo} sx={{ width: 30, height: 30 }} />
                    }
                    <span className="text-sm font-DMsans font-medium">{business?.name || ' No Registered Bususiness'}</span>
                </div>
            </div>
          ) 
        },
      },
      {
        field: 'businessPhone',
        headerName: 'Business Phone',
        width: 200,
        type: 'number',
        renderCell: (params) => {
          const business = params.row.business;
          return (
            <div className="">
              { business?.phone || 'No Phone Number' }
            </div>
          ) 
        },
      },
      {
        field: 'businessEmail',
        headerName: 'Business Email',
        width: 200,
        renderCell: (params) => {
            const business = params.row.business
            return (
                <div>
                    {
                        business?.email ? business?.email : " No Business Email"
                    }
                </div>
            )
        },
      },
      {
        field: 'action',
        headerName: 'Action',
        width: 300,
        renderCell: (params) => {
            const user = params.row
            return (
                <div className="borde pl-8">
                {
                    user.accountStatus ? (
                        <Button
                            variant="outlined"
                            
                            onClick={(e) => {
                                e.stopPropagation();
                                handleActivation(params.row)
                            }}
                            >
                            De-Activate Account
                        </Button>
                    ) : (
                        <Button
                        onClick={(e) => {
                            e.stopPropagation();
                            handleActivation(params.row)
                        }}
                        >
                            Activate Account
                        </Button>
                    )
                }


              </div>
            )
        },
      },
    ];
  
      return (
        <div>
            <Paper className="md:w-full overflow-x-auto md:h-[390px]" >
      
              {/* DataGrid Table */}
              <DataGrid
                rows={filteredRows}
                columns={columns}
                pageSize={2}
                rowsPerPageOptions={[5, 10]}
                checkboxSelection
                disableSelectionOnClick
                onRowSelectionModelChange={handleSelectionChange}
                sx={{ border: 0 }}
                // rowHeight={0}
              />
        
            </Paper>
            {
              loading && <ScaleLoadingSpinner loading={loading} />
            }

            <AlertHandler 
                severity={severity} 
                openAlert={openAlert} 
                setOpenAlert={setOpenAlert} 
                message={message}
            />
        </div>
      )
  }
  
  UsersTable.propTypes = {
    filteredRows: PropTypes.array.isRequired,
    handleSelectionChange: PropTypes.func.isRequired,
    handleAddUser: PropTypes.func.isRequired
  }
export default UsersTable;