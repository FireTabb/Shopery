import { getProfile } from "../../services/profile-services";
import EditAccountForm from "./edit-account-form";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

async function EditAccount() {
  let profile;
  try {
    profile = await getProfile();
  } catch (error) {
    if (error instanceof AppError)
      return (
        <section className="wrapper mt-35 flex items-center flex-col">
          <p className="text-red-500">{getErrorMessage(error.code)}</p>
        </section>
      );

    throw error;
  }

  return (
    <div className="w-full max-w-246 mx-auto bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* =========================================
        Header
        ========================================= */}
      <div className="px-6 sm:px-8 py-5 border-b border-gray-100">
        <h2 className="bxm text-gray-900">Account Settings</h2>
      </div>

      {/* =========================================
        Form Section
        ========================================= */}
      {/* TODO: Connect form to your submit handler / server action */}
      <EditAccountForm profile={profile} />
    </div>
  );
}

export default EditAccount;
