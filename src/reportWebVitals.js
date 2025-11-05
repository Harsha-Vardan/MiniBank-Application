// reportWebVitals.js
// Minimal implementation used by create-react-app to report web vitals.
// The app imports `reportWebVitals` from './reportWebVitals' in `src/index.js`.

const reportWebVitals = (onPerfEntry) => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import("web-vitals")
      .then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
        getCLS(onPerfEntry);
        getFID(onPerfEntry);
        getFCP(onPerfEntry);
        getLCP(onPerfEntry);
        getTTFB(onPerfEntry);
      })
      .catch((err) => {
        // swallow import errors in environments where web-vitals isn't available
        // (it's optional for local dev)
        // console.warn('web-vitals not available', err);
      });
  }
};

export default reportWebVitals;
