const UserCards = ({ users }) => {
  return (
    <>
      <div className="bg-lightWhite border border-deepBlack rounded-lg 
                flex flex-col px-5 py-4 mb-15 space-y-4
                w-100 h-70 overflow-y-auto">
        <div className="">
          <h1 className="font-heading text-2xl">Users List</h1>
          
        </div>

        <div className="flex flex-col">
          <div className="flex justify-evenly">
            <h3 className="items-center text-sm">Name</h3>
            <h3 className=" items-center text-sm">
              Email
            </h3>
          </div>

          <div>
            {users.map((user, index) => (
              <div className="flex justify-evenly" key={index}>
                <h3 className=" text-sm">{user.name}</h3>
                <h3 className=" text-sm">{user.email}</h3>
              </div>
            ))}
          </div>

          
        </div>

        
      </div>
    </>
  );
};

export default UserCards;
