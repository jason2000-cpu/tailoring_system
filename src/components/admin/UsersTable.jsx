import PropTypes from "prop-types";
import { Avatar, Button } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useMutation, useQuery } from "@apollo/client";
import { FETCH_ALL_USERS_QUERY, TOGGLE_ACTIVATION_MUTATION } from "../../mutations/user";
import { ScaleLoadingSpinner } from "../user/UI/LoadingSpinner";
import { useAlert } from "../../hooks/useAlert";

function UsersTable({ filteredRows, handleSelectionChange }) {
    const { notify } = useAlert();
    const { refetch } = useQuery(FETCH_ALL_USERS_QUERY);
    const [ toggleActivation, { loading }] = useMutation(TOGGLE_ACTIVATION_MUTATION);

    const handleActivation = async (row) => {
      try {
        const response = await toggleActivation({ variables: { userId: Number(row.id) }})
        const { status, message } = response.data.toggleActivation;
        if (status === 'Success') {
          notify(message, 'success');
          await refetch();
        }

      }catch(error) {
        console.log(error.message)
        notify(error.message, 'error');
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
                            color="error"
                            size="small"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleActivation(params.row)
                            }}
                            >
                            De-Activate Account
                        </Button>
                    ) : (
                        <Button
                        variant="contained"
                        color="primary"
                        size="small"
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
        <div className="md:w-full overflow-x-auto md:h-[390px]">
              <DataGrid
                rows={filteredRows}
                columns={columns}
                initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
                pageSizeOptions={[10, 25, 50]}
                checkboxSelection
                disableRowSelectionOnClick
                onRowSelectionModelChange={handleSelectionChange}
                sx={{ border: 0 }}
              />
            {
              loading && <ScaleLoadingSpinner loading={loading} />
            }
        </div>
      )
  }

  UsersTable.propTypes = {
    filteredRows: PropTypes.array.isRequired,
    handleSelectionChange: PropTypes.func.isRequired,
  }
export default UsersTable;
