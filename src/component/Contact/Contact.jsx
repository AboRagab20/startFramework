import React from "react";

export default function Contact() {
  return (
    <>
      <div>
        <div className="app-contact">
          <div className="mb-4">
            <div className="pt-3 container">
              <div className="app-star">
                <div
                  className="text-center pt-4">
                  <h2 className="text-uppercase mb-3 fs-1 fw-bolder">
                    conatct section
                  </h2>
                  <div className="d-flex align-items-center justify-content-center mb-3">
                    <div className="line me-3"></div>
                    <i  className="fa-solid fa-star"></i>
                    <div className="line ms-3"></div>
                  </div>
                </div>
              </div>
              <form className="w-50 p-3 mx-auto mt-5 ng-pristine ng-valid ng-touched">
                
                <input  id="userName" type="text" placeholder="userName" name="userName" className="form-control border-0 border-bottom py-3 position-relative ng-pristine ng-valid ng-touched">
                </input>
               
                <input  id="userAge" type="text" placeholder="userAge" name="userName" className="form-control my-2 border-0 border-bottom py-3 position-relative ng-pristine ng-valid ng-touched">
                </input>
                
                <input  id="userEmail" type="text" placeholder="userEmail" name="userName" className="form-control my-2 border-0 border-bottom py-3 position-relative ng-pristine ng-valid ng-touched">
                </input>
                
                <input  id="userPassword" type="text" placeholder="userPassword" name="userName" className="form-control border-0 border-bottom py-3 position-relative ng-pristine ng-valid ng-touched">
                </input>
                <button  className="btn mt-4 text-white "> send Message </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
