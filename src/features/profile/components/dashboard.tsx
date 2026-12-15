import { getProfile } from "../services/profile-services";
import Image from "next/image";

async function Dashboard() {
  const profile = await getProfile();

  return (
    <div className="w-full max-w-246 mx-auto">
      {/* =========================================
        Profile & Billing Grid
        ========================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* =========================================
          Left Card: profile Profile Summary
          ========================================= */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 min-h-69.5 flex flex-col items-center justify-center text-center">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full overflow-hidden mb-4 bg-gray-100 shrink-0">
            {/* TODO: Replace with Next.js <Image> if needed */}
            <Image src={"/images/default.png"} alt="profile-img" width={100} height={100} />
          </div>

          {/* profile Name */}
          <h3 className="bxm text-gray-900 mb-1">{`${profile.first_name} ${profile.last_name}`}</h3>

          {/* Role */}
          <span className="bsr text-gray-400 mb-4">Customer</span>

          {/* Edit Profile Action */}
          {/* TODO: Connect to profile edit route or modal handler */}
          <button
            type="button"
            className="bgm text-primary hover:text-hard-primary transition-colors"
          >
            Edit Profile
          </button>
        </div>

        {/* =========================================
          Right Card: Billing Address
          ========================================= */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 min-h-69.5 flex flex-col justify-center text-left">
          {/* Section Header */}
          <span className="bts text-gray-400 uppercase tracking-wider mb-3">Billing Address</span>

          {/* Billing Name */}
          <h4 className="bls text-gray-900 mb-3">{`${profile.first_name} ${profile.last_name}`}</h4>

          {/* Address Lines */}
          {/* <div className="flex flex-col gap-0.5 mb-3">
            <span className="bmr text-gray-500">{profile.billing.addressLine1}</span>
            {profile.billing.addressLine2 && (
              <span className="bmr text-gray-500">{profile.billing.addressLine2}</span>
            )}
          </div> */}

          {/* Contact Info */}
          <div className="flex flex-col gap-1 mb-5">
            {/* <span className="bgr text-gray-900">{profile.email}</span> */}
            <span className="bgr text-gray-900">{profile.phone}</span>
          </div>

          {/* Edit Address Action */}
          {/* TODO: Connect to address edit route or modal handler */}
          <button
            type="button"
            className="bgm text-primary hover:text-hard-primary transition-colors text-left w-fit"
          >
            Edit Address
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
