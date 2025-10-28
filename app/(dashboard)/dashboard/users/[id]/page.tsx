


export default async function Page({ params }: { params: Promise<{ id: number }> }) {
    const { id } = await params;
  return (
    <div>
      <h1>User Details Page</h1>
      <p>This is the user details page.</p>
      <p>{id}</p>
    </div>
  );
}
