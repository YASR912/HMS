var Login = function() {
    "use strict";

    var runSetDefaultValidation = function() {
        $.validator.setDefaults({
            errorElement: "span",
            errorClass: 'help-block',

            errorPlacement: function(error, element) {
                error.insertAfter(element);
            },

            ignore: ':hidden',

            success: function(label, element) {
                $(element).closest('.form-group').removeClass('has-error');
            },

            highlight: function(element) {
                $(element).closest('.form-group').addClass('has-error');
            },

            unhighlight: function(element) {
                $(element).closest('.form-group').removeClass('has-error');
            }
        });
    };

    var runLoginValidator = function() {
        var form = $('.form-login');

        form.validate({
            rules: {
                username: {
                    required: true,
                    minlength: 2
                },
                password: {
                    required: true,
                    minlength: 3
                }
            },
            messages: {
                username: {
                    required: "Enter username"
                },
                password: {
                    required: "Enter password",
                    minlength: "Minimum 3 characters"
                }
            }
        });
    };

    var runForgotValidator = function() {
        $('.form-forgot').validate({
            rules: {
                email: {
                    required: true
                }
            }
        });
    };

    var runRegisterValidator = function() {
        $('.form-register').validate({
            rules: {
                full_name: {
                    minlength: 2,
                    required: true
                },
                address: {
                    minlength: 2,
                    required: true
                },
                city: {
                    minlength: 2,
                    required: true
                },
                gender: {
                    required: true
                },
                email: {
                    required: true
                },
                password: {
                    minlength: 6,
                    required: true
                },
                password_again: {
                    required: true,
                    minlength: 6,
                    equalTo: "#password"
                }
            }
        });
    };

    return {
        init: function() {
            runSetDefaultValidation();
            runLoginValidator();
            runForgotValidator();
            runRegisterValidator();
        }
    };
}();