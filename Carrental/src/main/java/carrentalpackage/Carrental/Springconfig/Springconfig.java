package carrentalpackage.Carrental.Springconfig;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;

@EnableWebSecurity
@Configuration
public class Springconfig {

    @Bean
public BCryptPasswordEncoder ecrytdecryt(){
    return  new BCryptPasswordEncoder();
}

    @Bean
    public UserDetailsService userDetailsService(){
        UserDetails admin= User.withUsername("mic").
                  roles("ADMIN").
                password(ecrytdecryt().encode("123")).
                build();
        UserDetails user1= User.withUsername("kumar").
                roles("USER")
                .password(ecrytdecryt().encode("12345"))
                .build();
        return  new InMemoryUserDetailsManager(admin,user1);
    }

@Bean
public SecurityFilterChain securityFilterChain(HttpSecurity http){
        http.csrf(csrf-> csrf.disable())
                .authorizeHttpRequests(authz
                ->authz.requestMatchers("/Car/getcardata").authenticated()
                        .requestMatchers("/admin/Display_admin").hasRole("ADMIN")
                        .requestMatchers("/Car/Add").authenticated()
                        .anyRequest().authenticated())
                .httpBasic(basic->{}) // postman allow
                .formLogin(form->form.permitAll());  // authenication to general form
        return  http.build();
}

}
