package carrentalpackage.Carrental.Controller;

import carrentalpackage.Carrental.DTO.CarrentalDto;
import carrentalpackage.Carrental.Entity.CarrentalEntity;
import carrentalpackage.Carrental.Service.CarrentalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin
@RequestMapping("/Car")
public class CarrentalController {
    @Autowired
    private CarrentalService carrentalService;

    @PostMapping("/Add")
    public CarrentalEntity Adddata(@RequestBody CarrentalDto carrentalDto){
       return carrentalService.AddDatalogic(carrentalDto);

    }
}
