import type { StatusProps } from '../types/props'

function ApiStatus({ status, error }: StatusProps) {
  if (status === 'loading') {
    return <p>Loading users...</p>;
  }

  if (status === 'error') {
    return <p style={{ color: 'red' }}>{error}</p>;
  }

  return (
    <p style={{ color: 'green' }}>
      API Connected Successfully
    </p>
  );
}

export default ApiStatus;