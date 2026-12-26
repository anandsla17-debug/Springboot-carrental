package carrentalpackage.Carrental.Springconfig;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;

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

}
