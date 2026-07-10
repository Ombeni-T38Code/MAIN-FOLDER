import { useState } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  CreditCard,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import { Button } from "../ui/button";
import { Input } from "../ui/input";

export function DonateForm() {
  const [amount, setAmount] = useState("50");
  const [isCustom, setIsCustom] = useState(false);
  const [loading, setLoading] = useState(false);

  const amounts = ["25", "50", "100", "250", "500"];

  const handleDonate = (e) => {
    e.preventDefault();

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      alert(
        `Thank you for your generous support of $${amount}!`
      );
    }, 1500);
  };

  return (
    <section
      id="donate"
      className="py-24 bg-white"
    >
      <div className="container mx-auto px-4 md:px-6">

        <div className="max-w-6xl mx-auto rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 flex flex-col lg:flex-row">


          {/* LEFT CONTENT */}

          <div className="lg:w-1/2 bg-emerald-600 text-white p-10 md:p-16 relative">

            <Heart
              className="absolute top-8 right-8 w-20 h-20 text-white/10"
              fill="currentColor"
            />


            <h2 className="text-sm uppercase tracking-widest font-bold text-emerald-200 mb-4">
              Invest in Change
            </h2>


            <h3 className="text-4xl md:text-5xl font-bold leading-tight mb-8">

              Your Support Can{" "}

              <span className="text-emerald-300">
                Empower Communities
              </span>

            </h3>


            <div className="space-y-8">


              <div className="flex gap-4">

                <ShieldCheck className="w-7 h-7" />

                <div>

                  <h4 className="font-bold text-xl">
                    Transparency
                  </h4>

                  <p className="text-emerald-100">
                    We ensure accountability and responsible use of resources.
                  </p>

                </div>

              </div>



              <div className="flex gap-4">

                <Heart className="w-7 h-7" />

                <div>

                  <h4 className="font-bold text-xl">
                    Direct Impact
                  </h4>

                  <p className="text-emerald-100">
                    Your donation supports education, livelihoods and resilience.
                  </p>

                </div>

              </div>



              <div className="flex gap-4">

                <CreditCard className="w-7 h-7" />

                <div>

                  <h4 className="font-bold text-xl">
                    Secure Giving
                  </h4>

                  <p className="text-emerald-100">
                    Safe and simple donation process.
                  </p>

                </div>

              </div>


            </div>



            <div className="border-t border-white/20 mt-10 pt-6">

              <p className="italic text-emerald-100">
                "Lasting change begins within the community."
              </p>

              <p className="mt-3 font-bold">
                — Springs of Hope Team
              </p>

            </div>


          </div>




          {/* FORM */}

          <div className="lg:w-1/2 bg-white p-10 md:p-16">


            <form
              onSubmit={handleDonate}
              className="space-y-8"
            >


              <div>


                <h4 className="text-xl font-bold mb-5">
                  Choose Donation Amount
                </h4>


                <div className="grid grid-cols-3 gap-3">


                  {amounts.map((item)=>(

                    <button

                      key={item}

                      type="button"

                      onClick={()=>{

                        setAmount(item);

                        setIsCustom(false);

                      }}


                      className={`
                      py-4 rounded-xl border-2 font-bold
                      ${
                        !isCustom && amount===item
                        ?
                        "bg-emerald-600 text-white border-emerald-600"
                        :
                        "border-slate-200"
                      }
                      `}

                    >

                      ${item}

                    </button>


                  ))}



                  <button

                    type="button"

                    onClick={()=>setIsCustom(true)}

                    className={`
                    py-4 rounded-xl border-2 font-bold
                    ${
                      isCustom
                      ?
                      "bg-emerald-600 text-white border-emerald-600"
                      :
                      "border-slate-200"
                    }
                    `}

                  >

                    Custom

                  </button>


                </div>



                {isCustom && (

                  <motion.div

                    initial={{
                      opacity:0
                    }}

                    animate={{
                      opacity:1
                    }}

                    className="mt-4"

                  >

                    <Input

                      type="number"

                      value={amount}

                      onChange={(e)=>setAmount(e.target.value)}

                      placeholder="Enter amount"

                      className="h-14"

                    />


                  </motion.div>


                )}


              </div>





              <div className="space-y-4">


                <h4 className="text-xl font-bold">
                  Your Information
                </h4>


                <div className="grid grid-cols-2 gap-4">


                  <Input
                    placeholder="First Name"
                    required
                  />


                  <Input
                    placeholder="Last Name"
                    required
                  />


                </div>


                <Input

                  type="email"

                  placeholder="Email Address"

                  required

                />


              </div>





              <Button

                type="submit"

                disabled={loading}

                className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 text-white text-lg"

              >

                {loading
                  ? "Processing..."
                  :
                  `Donate $${amount} Now`
                }


                <ArrowRight className="ml-2"/>


              </Button>



            </form>


          </div>


        </div>

      </div>

    </section>
  );
}


export default DonateForm;