import PropTypes from "prop-types";
import { HashLoader, ScaleLoader } from "react-spinners";

const override = {
    display: "block",
    margin: "0 auto",
    borderColor: "red",
  };


export function HashLoadingSpinner({ loading }) {
    return (
      <>
        {loading && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-5">
            <div className="sweet-loading">
              <HashLoader
                color={'#1C4532'}
                loading={loading}
                cssOverride={override}
                size={40}
                aria-label="Loading Spinner"
                data-testid="loader"
              />
            </div>
          </div>
        )}
      </>
    )
  }


export function ScaleLoadingSpinner({ loading }) {
  return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[gray] bg-opacity-50">
            <div className="sweet-loading">
            <ScaleLoader
                color={'#1C4532'}
                loading={loading}
                cssOverride={override}
                size={40}
                aria-label="Loading Spinner"
                data-testid="loader"
            />
            </div>
        </div>
  )
}

HashLoadingSpinner.propTypes = {
  loading: PropTypes.bool.isRequired
}

ScaleLoadingSpinner.propTypes = {
  loading: PropTypes.bool.isRequired
}





