type Props = {
  totalUsers: number;
  totalCompanies: number;
};

function SummaryCard({ totalUsers, totalCompanies }: Props) {
  return (
    <div className="summary-container">
      <div className="summary-card">
        <h3>Total Users</h3>
        <h1>{totalUsers}</h1>
      </div>

      <div className="summary-card">
        <h3>Total Companies</h3>
        <h1>{totalCompanies}</h1>
      </div>
    </div>
  );
}

export default SummaryCard;